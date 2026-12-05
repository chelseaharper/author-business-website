import { useEffect } from 'react';
import './NewsletterForm.css';

type MailerLite = ((...args: unknown[]) => void) & { q?: unknown[][] };

const NewsletterForm = () => {
    useEffect(() => {
        const browserWindow = window as Window & { ml?: MailerLite };

        if (!browserWindow.ml) {
            const mailerLite = ((...args: unknown[]) => {
                (mailerLite.q ??= []).push(args);
            }) as MailerLite;
            browserWindow.ml = mailerLite;

            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://assets.mailerlite.com/js/universal.js';
            script.id = 'mailerlite-universal-script';
            document.head.appendChild(script);
        }

        // Load the SDK only after React has mounted the .ml-embedded element.
        browserWindow.ml('account', '422241');
    }, []);

    return (
        <div className="newsletter-form">
            <div className="ml-embedded" data-form="hfKOlg" />
        </div>
    );
}

export default NewsletterForm;