'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { Copy01Icon, MailSend01Icon } from '@hugeicons/core-free-icons';

import { GlassActionButton } from '@/components/liquid-glass';
import {
    GlassDialog,
    GlassDialogClose,
    GlassDialogContent,
    GlassDialogDescription,
    GlassDialogFooter,
    GlassDialogTitle,
    GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog';
import { toast } from '@/components/liquid-glass/glass-toast';
import { EMAIL } from '@/components/site/CopyEmail';

const field =
    'w-full rounded-2xl border border-current/15 bg-current/[0.06] px-4 py-3 text-[15px] outline-none placeholder:text-current/45 focus:border-current/40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ring)]';
const label = 'flex flex-col gap-1.5 text-[13px] font-semibold';

async function send(data: { name: string; email: string; phone: string; message: string }) {
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

/**
 * Two ways to reach me. A note: a pane of glass rises over the dimmed page with a short form,
 * and its sending shows as a toast that turns into the result. The address: a button whose arrow
 * melts into it as it copies, and stays merged until it splits off again.
 */
export function Contact() {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <GlassDialog>
                <GlassDialogTrigger size="lg" material="tinted" className="bg-white text-neutral-900" icon={<HugeiconsIcon icon={MailSend01Icon} />}>
                    Write me a note
                </GlassDialogTrigger>
                <GlassDialogContent className="w-[min(30rem,calc(100vw-2rem))]">
                    <GlassDialogTitle>Send a note</GlassDialogTitle>
                    <GlassDialogDescription>It comes straight to my inbox, and you get a copy. I reply within a day or two.</GlassDialogDescription>
                    <form
                        method="dialog"
                        className="mt-5 flex flex-col gap-4"
                        onSubmit={(event) => {
                            const form = new FormData(event.currentTarget);
                            const data = {
                                name: String(form.get('name') || ''),
                                email: String(form.get('email') || ''),
                                phone: '',
                                message: String(form.get('message') || ''),
                            };
                            const first = data.name.trim().split(/\s+/)[0] || 'there';
                            toast.promise(send(data), {
                                loading: 'Sending your note…',
                                success: { title: `Thanks, ${first}`, description: 'Your note is in my inbox. A copy is on its way to you.' },
                                error: { title: 'That did not send', description: `Try again, or write to ${EMAIL}.` },
                            });
                        }}
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className={label}>
                                Name
                                <input name="name" required autoComplete="name" className={field} placeholder="Ada Lovelace" />
                            </label>
                            <label className={label}>
                                Email
                                <input name="email" type="email" required autoComplete="email" className={field} placeholder="ada@example.com" />
                            </label>
                        </div>
                        <label className={label}>
                            Message
                            <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="What are you building?" />
                        </label>
                        <GlassDialogFooter>
                            <GlassDialogClose>Cancel</GlassDialogClose>
                            <GlassDialogClose type="submit" variant="solid">
                                Send
                            </GlassDialogClose>
                        </GlassDialogFooter>
                    </form>
                </GlassDialogContent>
            </GlassDialog>

            <GlassActionButton
                size="lg"
                tint={0.25}
                icon={<HugeiconsIcon icon={Copy01Icon} />}
                pendingLabel="Copying"
                successLabel="Copied"
                errorLabel="Opening your mail app"
                resetAfter={2400}
                onAction={async () => {
                    await navigator.clipboard.writeText(EMAIL);
                    toast.success('Email copied', { description: EMAIL });
                }}
                onActionError={() => {
                    window.location.href = `mailto:${EMAIL}`;
                }}
            >
                {EMAIL}
            </GlassActionButton>
        </div>
    );
}
