import React, { useRef, useState, useEffect } from 'react';

const EmailDetail = ({ email: initialEmail, onReply, onForward }) => {
    const [email, setEmail] = useState(initialEmail);
    const iframeRef = useRef(null);

    useEffect(() => {
        setEmail(initialEmail);
    }, [initialEmail]);

    const handleIframeLoad = () => {
        try {
            if (iframeRef.current && iframeRef.current.contentWindow) {
                const height = iframeRef.current.contentWindow.document.body.scrollHeight;
                iframeRef.current.style.height = `${height + 40}px`;
            }
        } catch (e) {
            console.warn("Could not resize iframe automatically", e);
        }
    };

    if (!email) return null;

    const { subject, sender, recipients, date, body_text, category, priority, account_email } = email;

    let formattedDate = 'Unknown Date';
    try {
        if (date) {
            formattedDate = new Date(date).toLocaleString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    } catch (e) {
        console.warn("Date parsing failed", e);
    }

    // Extract initial for avatar
    const safeSender = sender || 'Unknown Sender';
    const senderName = safeSender.split('<')[0].trim().replace(/"/g, '') || 'Unknown';
    const initial = senderName.charAt(0).toUpperCase();

    // Extract email address for display
    const senderEmail = safeSender.match(/<([^>]+)>/)?.[1] || safeSender;

    const getAvatarColor = (name) => {
        const colors = [
            'bg-rose-100 text-rose-600',
            'bg-orange-100 text-orange-600',
            'bg-amber-100 text-amber-600',
            'bg-emerald-100 text-emerald-600',
            'bg-teal-100 text-teal-600',
            'bg-cyan-100 text-cyan-600',
            'bg-indigo-100 text-indigo-600',
            'bg-violet-100 text-violet-600',
            'bg-fuchsia-100 text-fuchsia-600',
            'bg-pink-100 text-pink-600'
        ];
        const charCode = name ? name.charCodeAt(0) : 0;
        return colors[charCode % colors.length];
    };

    const avatarColorClass = getAvatarColor(senderName);

    return (
        <div>
            {/* Email Header Region */}
            <div className="p-6 md:p-8 border-b border-gray-100 bg-white">
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start gap-4">
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight tracking-tight">{subject || "(No Subject)"}</h1>
                        <div className="flex flex-wrap gap-2 shrink-0 pt-1">
                            {priority && (
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border shadow-sm ${priority.toLowerCase() === 'high' ? 'bg-red-50 text-red-700 border-red-100' :
                                    priority.toLowerCase() === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                        'bg-emerald-50 text-emerald-700 border-emerald-100'
                                    }`}>
                                    {priority}
                                </span>
                            )}
                            {category && (
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-gray-100 text-gray-600 border border-gray-200 shadow-sm">
                                    {category}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start justify-between mt-2">
                        <div className="flex items-center space-x-4">
                            <div className={`h-12 w-12 rounded-full flex items-center justify-center text-lg font-bold shadow-sm ${avatarColorClass}`}>
                                {initial}
                            </div>
                            <div>
                                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                                    <span className="font-bold text-gray-900 text-base">{senderName}</span>
                                    <span className="text-sm text-gray-500">&lt;{senderEmail}&gt;</span>
                                </div>
                                <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                                    <span>To:</span>
                                    <span className="text-gray-700 font-medium">{recipients || 'Me'}</span>
                                    {account_email && (
                                        <>
                                            <span className="text-gray-300 mx-1">•</span>
                                            <span className="text-gray-400">via {account_email}</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">{formattedDate}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Email Body */}
            <div className="min-h-[300px] bg-white">
                {email.body_html ? (
                    <iframe
                        ref={iframeRef}
                        onLoad={handleIframeLoad}
                        title="Email Content"
                        srcDoc={email.body_html}
                        className="w-full border-none transition-all duration-300"
                        style={{ minHeight: '60vh' }}
                        sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin"
                    />
                ) : (
                    <div className="prose prose-indigo prose-lg max-w-none text-gray-700 leading-relaxed font-sans p-6 md:p-8">
                        {body_text && body_text.split('\n').map((line, i) => (
                            <p key={i} className="mb-4 whitespace-pre-wrap">{line}</p>
                        ))}
                    </div>
                )}
            </div>

            {/* Action Footer (Internal) */}
            <div className="px-6 py-6 md:px-8 border-t border-gray-100 bg-gray-50/30 flex space-x-3">
                <button
                    onClick={() => onReply && onReply({
                        to: senderEmail,
                        subject: `Re: ${subject}`,
                        replyTo: true,
                        originalSender: `${senderName} <${senderEmail}>`,
                        originalDate: formattedDate,
                        originalBody: body_text || '',
                        accountId: email.account_id // Pass account ID to pre-select sender
                    })}
                    className="flex items-center space-x-2 px-5 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium shadow-sm hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900 transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500"
                >
                    <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                    </svg>
                    <span>Reply</span>
                </button>
                <button
                    onClick={() => onForward && onForward({
                        subject: `Fwd: ${subject}`,
                        replyTo: true,
                        originalSender: `${senderName} <${senderEmail}>`,
                        originalDate: formattedDate,
                        originalBody: body_text || '',
                        accountId: email.account_id
                    })}
                    className="flex items-center space-x-2 px-5 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium shadow-sm hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900 transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500"
                >
                    <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span>Forward</span>
                </button>
            </div>
        </div>
    );
};

export default EmailDetail;
