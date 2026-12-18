// SHARED 🔒 — ном ва параметрҳо иваз намешаванд.
// createNotification(userId, type, fromUserId, postId?)
//   userId     — ба кӣ огоҳӣ меравад
//   type       — 'like' | 'comment' | 'request' | 'accepted'
//   fromUserId — кӣ амал кард
//   postId     — танҳо барои 'like' ва 'comment'
// Dev 1: дар connections ('request', 'accepted'). Dev 2: дар posts ('like', 'comment').
import { readData, writeData, nextId } from './db.js';

const TYPES = ['like', 'comment', 'request', 'accepted'];

async function createNotification(userId, type, fromUserId, postId = null) {
  // Ба худ огоҳӣ намефиристем
  if (Number(userId) === Number(fromUserId)) return null;
  if (!TYPES.includes(type)) throw new Error(`Unknown notification type: ${type}`);

  const notifications = await readData('notifications');
  const notification = {
    id: nextId(notifications),
    userId: Number(userId),
    type,
    fromUserId: Number(fromUserId),
    postId: postId == null ? null : Number(postId),
    read: false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notification);
  await writeData('notifications', notifications);
  return notification;
}

export default createNotification;
