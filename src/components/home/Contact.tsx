'use client';

import { useState, type FormEvent } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, Copy01Icon, MailSend01Icon } from '@hugeicons/core-free-icons';

import { GlassActionButton, GlassButton, GlassCard } from '@/components/liquid-glass';
import { toast } from '@/components/liquid-glass/glass-toast';
import { EMAIL } from '@/components/site/CopyEmail';

const field =
    'w-full rounded-2xl border border-border bg-background/50 px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-border-strong focus:bg-background/80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ring)] disabled:opacity-60';
const label = 'flex flex-col gap-1.5 text-[13px] font-semibold text-foreground';

type Note = { name: string; email: string; phone: string; message: string };

async function send(data: Note) {
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

/** The address as a button: its arrow melts into it as it copies. */
export function CopyEmailAction() {
    return (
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
    );
}

/** The note form, on a pane of glass over the panel's colour. Sending shows as a toast that turns into the result. */
export function ContactForm() {
    const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
    const [sentTo, setSentTo] = useState('');

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formEl = event.currentTarget;
        const form = new FormData(formEl);
        const data: Note = {
            name: String(form.get('name') || '').trim(),
            email: String(form.get('email') || '').trim(),
            phone: String(form.get('phone') || '').trim(),
            message: String(form.get('message') || '').trim(),
        };
        const first = data.name.split(/\s+/)[0] || 'there';
        setState('sending');
        const sending = send(data);
        toast.promise(sending, {
            loading: 'Sending your note…',
            success: { title: `Thanks, ${first}`, description: 'Your note is in my inbox. A copy is on its way to you.' },
            error: { title: 'That did not send', description: `Try again, or write to ${EMAIL}.` },
        });
        sending.then(
            () => {
                formEl.reset();
                setSentTo(first);
                setState('sent');
            },
            () => setState('idle'),
        );
    };

    return (
        <GlassCard className="w-full p-6 text-left sm:p-8">
            {state === 'sent' ? (
                <div role="status" className="flex min-h-[22rem] flex-col items-center justify-center gap-4 text-center">
                    <span className="grid size-14 place-items-center rounded-full bg-live/15 text-live">
                        <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-7" />
                    </span>
                    <h3 className="text-title font-semibold tracking-[-0.02em] text-foreground">Thanks, {sentTo}.</h3>
                    <p className="max-w-[32ch] text-body text-muted-foreground">Your note is in my inbox and a copy is on its way to you. I reply within a day or two.</p>
                    <GlassButton size="md" tint={0.3} className="mt-2" onClick={() => setState('idle')}>
                        Send another
                    </GlassButton>
                </div>
            ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4" aria-labelledby="note-title">
                    <div>
                        <h3 id="note-title" className="text-[20px] font-semibold tracking-[-0.02em] text-foreground">
                            Send a note
                        </h3>
                        <p className="mt-1 text-body-sm text-muted-foreground">Straight to my inbox, with a copy to you.</p>
                    </div>
                    <fieldset disabled={state === 'sending'} className="flex flex-col gap-4">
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
                            <span>
                                Phone <span className="font-normal text-muted-foreground">(optional)</span>
                            </span>
                            <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+91 98765 43210" />
                        </label>
                        <label className={label}>
                            Message
                            <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="What are you building?" />
                        </label>
                    </fieldset>
                    <div className="mt-1 flex items-center justify-between gap-4">
                        <p className="text-caption text-muted-foreground">I reply within a day or two.</p>
                        <GlassButton
                            type="submit"
                            size="lg"
                            material="tinted"
                            disabled={state === 'sending'}
                            className="bg-brand text-white"
                            icon={<HugeiconsIcon icon={MailSend01Icon} />}
                        >
                            {state === 'sending' ? 'Sending…' : 'Send'}
                        </GlassButton>
                    </div>
                </form>
            )}
        </GlassCard>
    );
}
