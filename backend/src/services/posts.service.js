// OWNER: DEV 2 — Сервис постов, лайков и комментариев (posts.json, comments.json).
import createNotification from "../utils/createNotification.js"
import { nextId, readData, writeData } from "../utils/db.js"
import { writeNotifications } from "./notifications.service.js"

let pendingWrite = Promise.resolve()

function writeFeed(change) {
  // Дархостҳо навбати ҳамдигарро мегиранд, то тағйироти JSON гум нашавад.
  const result = pendingWrite.then(change)
  pendingWrite = result.catch(() => {})
  return result
}
function getPost(posts, id) {
  const post = posts.find((p) => p.id === id)
  if (!post) {
    const err = new Error("Post not found")
    err.status = 404
    throw err
  }
  return post
}
function getOwnPost(posts, userId, id) {
  const post = getPost(posts, id)
  if (post.authorId !== userId) {
    const err = new Error("Not your post")
    err.status = 403
    throw err
  }
  return post
}

function getAuthor(users, authorId) {
  const author = users.find((u) => u.id === authorId)
  if (!author) return null

  const { id, firstName, lastName, headline, avatarUrl } = author
  return { id, firstName, lastName, headline, avatarUrl }
}

export async function getPosts() {
  const posts = await readData("posts")
  const users = await readData("users")
  const comments = await readData("comments")
  posts.sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt) || second.id - first.id)
  return posts.map((el) => ({
    ...el,
    author: getAuthor(users, el.authorId),
    commentsCount: comments.filter((c) => c.postId === el.id).length,
  }))
}

export async function createPost(userId, data) {
  return writeFeed(async () => {
    const posts = await readData("posts")
    const users = await readData("users")
    const createdAt = new Date().toISOString()
    const post = {
      id: nextId(posts),
      authorId: userId,
      text: data.text,
      imageUrl: data.imageUrl,
      likes: [],
      createdAt,
      updatedAt: createdAt,
    }
    posts.push(post)
    await writeData("posts", posts)
    return { ...post, author: getAuthor(users, userId) }
  })
}

export async function updatePost(userId, id, data) {
  return writeFeed(async () => {
    const posts = await readData("posts")
    const post = getOwnPost(posts, userId, id)
    post.text = data.text
    post.imageUrl = data.imageUrl
    post.updatedAt = new Date().toISOString()
    await writeData("posts", posts)
    return post
  })
}

export async function deletePost(userId, id) {
  return writeFeed(async () => {
    const posts = await readData("posts")
    getOwnPost(posts, userId, id)
    const comments = await readData("comments")
    await writeData("comments", comments.filter((c) => c.postId !== id))
    try {
      await writeData("posts", posts.filter((p) => p.id !== id))
    } catch (error) {
      await writeData("comments", comments)
      throw error
    }
    return { message: "Post deleted" }
  })
}

export async function toggleLike(userId, id) {
  return writeFeed(async () => {
    const posts = await readData("posts")
    const post = getPost(posts, id)
    const likes = post.likes
    const likedByMe = !likes.includes(userId)
    post.likes = likedByMe ? [...likes, userId] : likes.filter((like) => like !== userId)

    await writeData("posts", posts)
    try {
      if (likedByMe) {
        await writeNotifications(async () => {
          await createNotification(post.authorId, "like", userId, post.id)
        })
      }
    } catch (error) {
      post.likes = likes
      await writeData("posts", posts)
      throw error
    }
    return { likesCount: post.likes.length, likedByMe }
  })
}

export async function getComments(id) {
  const posts = await readData("posts")
  getPost(posts, id)
  const comments = await readData("comments")
  const users = await readData("users")
  return comments.filter((c) => c.postId === id).map((el) => ({ ...el, author: getAuthor(users, el.authorId) }))
}

export async function addComment(userId, postId, text) {
  return writeFeed(async () => {
    const posts = await readData("posts")
    const post = getPost(posts, postId)
    const comments = await readData("comments")
    const users = await readData("users")
    const comment = { id: nextId(comments), postId, authorId: userId, text, createdAt: new Date().toISOString() }
    await writeData("comments", [...comments, comment])
    try {
      await writeNotifications(async () => {
        await createNotification(post.authorId, "comment", userId, postId)
      })
    } catch (error) {
      await writeData("comments", comments)
      throw error
    }
    return { ...comment, author: getAuthor(users, userId) }
  })
}
