import { defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import { Resend } from 'resend';

// .env の RESEND_API_KEY を読み込む（秘密情報なので git には入れない）。
const resend = new Resend(import.meta.env.RESEND_API_KEY);

// メール本文に値を埋め込む前の簡易エスケープ（HTML への悪意ある混入を防ぐ基本対策）。
const esc = (s = '') =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c,
  );

export const server = {
  trial: defineAction({
    accept: 'form', // <form> の FormData を受け取る
    input: z.object({
      name: z.string().trim().min(1, 'お名前を入力してください'),
      email: z.string().trim().email('メールアドレスを正しく入力してください'),
      tel: z.string().trim().optional(),
      date: z.string().trim().min(1, 'ご希望日を選択してください'),
      program: z.string().trim().optional(),
      note: z.string().trim().optional(),
    }),
    handler: async (input) => {
      console.log('🏋️ 体験申込を受信しました:', input);

      // --- 申込者へ確認メールを自動返信 ---
      try {
        await resend.emails.send({
          // テスト用の共有送信元。独自ドメインを認証すれば自社アドレスに変更可。
          from: 'FIT BASE <onboarding@resend.dev>',
          to: input.email,
          subject: '【FIT BASE】無料体験のお申し込みを受け付けました',
          html: `
            <div style="font-family: sans-serif; line-height: 1.7; color: #3d3b36;">
              <p>${esc(input.name)} 様</p>
              <p>このたびは FIT BASE の無料体験にお申し込みいただき、ありがとうございます。<br/>
              以下の内容で受け付けました。</p>
              <table style="border-collapse: collapse; margin: 16px 0;">
                <tr><td style="padding:4px 12px; color:#6b675e;">お名前</td><td style="padding:4px 12px;">${esc(input.name)}</td></tr>
                <tr><td style="padding:4px 12px; color:#6b675e;">ご希望日</td><td style="padding:4px 12px;">${esc(input.date)}</td></tr>
                <tr><td style="padding:4px 12px; color:#6b675e;">プログラム</td><td style="padding:4px 12px;">${esc(input.program || '未選択')}</td></tr>
                <tr><td style="padding:4px 12px; color:#6b675e;">電話番号</td><td style="padding:4px 12px;">${esc(input.tel || '未入力')}</td></tr>
              </table>
              <p>担当者より日程確認のご連絡をいたします。当日は手ぶらでお越しください。</p>
              <p style="margin-top:24px; color:#6b675e;">— FIT BASE</p>
            </div>
          `,
        });
        console.log('✅ 確認メールを送信しました →', input.email);
      } catch (e) {
        console.error('⚠️ 確認メール送信に失敗:', e);
        // 申込自体は受理する。メール失敗はログに残す（運用では再送・管理者通知を検討）。
      }

      return { ok: true };
    },
  }),

  // お問い合わせ（/contact）。trial と同じ仕組みの簡易版。
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().trim().min(1, 'お名前を入力してください'),
      email: z.string().trim().email('メールアドレスを正しく入力してください'),
      tel: z.string().trim().optional(),
      message: z.string().trim().min(1, 'お問い合わせ内容を入力してください'),
    }),
    handler: async (input) => {
      console.log('✉️ お問い合わせを受信しました:', input);

      try {
        await resend.emails.send({
          from: 'FIT BASE <onboarding@resend.dev>',
          to: input.email,
          subject: '【FIT BASE】お問い合わせを受け付けました',
          html: `
            <div style="font-family: sans-serif; line-height: 1.7; color: #3d3b36;">
              <p>${esc(input.name)} 様</p>
              <p>このたびは FIT BASE へお問い合わせいただき、ありがとうございます。<br/>
              以下の内容で受け付けました。担当者より追ってご連絡いたします。</p>
              <div style="margin:16px 0; padding:12px 16px; background:#f3efe6; border-radius:8px; white-space:pre-wrap;">${esc(input.message)}</div>
              <p style="margin-top:24px; color:#6b675e;">— FIT BASE</p>
            </div>
          `,
        });
        console.log('✅ お問い合わせ確認メールを送信しました →', input.email);
      } catch (e) {
        console.error('⚠️ 確認メール送信に失敗:', e);
      }

      return { ok: true };
    },
  }),
};
