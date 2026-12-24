
import 'dotenv/config';
import { Telegraf, Markup } from 'telegraf';
import { createServer } from 'node:http';

const bot = new Telegraf(process.env.BOT_TOKEN);
const OWNER_ID = process.env.OWNER_ID;

const menu = Markup.keyboard([
  ['🎬 Text to Video', '🖼️ Image to Video'],
  ['⚡ Seedance 2.6', '⚡ Seedance 2.5'],
  ['🎞️ Wan Video', '✨ Happy Wan Prime'],
  ['🎨 AI Image', '📂 Riwayat Video'],
  ['👤 Akun Saya', '💎 Beli Kredit']
]).resize();

bot.start((ctx) => {
  const owner = String(ctx.from.id) === OWNER_ID;
  ctx.reply(
    `🔥 FERI ANGGA AI GENERATOR\n\nSelamat datang, ${ctx.from.first_name}!\n${owner ? '👑 OWNER AKTIF' : '👤 PENGGUNA'}`,
    menu
  );
});

bot.command('id', (ctx) => {
  ctx.reply(`ID Telegram: ${ctx.from.id}`);
});

bot.command('admin', (ctx) => {
  if (String(ctx.from.id) !== OWNER_ID) {
    return ctx.reply('Khusus owner!');
  }
  ctx.reply('👑 PANEL OWNER FERI ANGGA');
});

bot.hears(
  ['🎬 Text to Video', '🖼️ Image to Video',
   '⚡ Seedance 2.6', '⚡ Seedance 2.5',
   '🎞️ Wan Video', '✨ Happy Wan Prime',
   '🎨 AI Image'],
  (ctx) => ctx.reply('🚧 Generator sedang disiapkan.')
);

bot.hears('👤 Akun Saya', (ctx) => {
  const owner = String(ctx.from.id) === OWNER_ID;
  ctx.reply(`ID: ${ctx.from.id}\nStatus: ${owner ? 'OWNER' : 'USER'}\nKredit: ${owner ? 'UNLIMITED' : '0'}`);
});

bot.hears('💎 Beli Kredit', (ctx) => {
  ctx.reply('💎 Pembelian kredit segera tersedia.');
});

bot.hears('📂 Riwayat Video', (ctx) => {
  ctx.reply('Belum ada riwayat video.');
});

const server = createServer((req, res) => {
  res.end('FERI ANGGA AI BOT AKTIF');
});

server.listen(process.env.PORT || 3000, '0.0.0.0');

bot.launch().then(() => console.log('FERI ANGGA AI AKTIF'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));



