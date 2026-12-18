// OWNER: SHARED — next-intl: забон аз cookie locale, матнҳо аз src/messages.
import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';

const LOCALES = ['en', 'ru', 'tj'];

export default getRequestConfig(async () => {
  const store = await cookies();
  const value = store.get('locale')?.value;
  // Cookie-и localhost барои ҳамаи лоиҳаҳо як аст: забони бегона (масалан tg) ояд, en мегирем
  const locale = LOCALES.find((el) => el === value) ?? 'en';

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
