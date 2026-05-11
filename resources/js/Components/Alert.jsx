import { useState, useEffect } from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Alert({ type = 'success', message, onClose }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            if (onClose) onClose();
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    const styles = {
        success: {
            background: '#052e16',
            border: '1px solid #16a34a',
            color: '#4ade80',
            icon: <CheckCircleIcon style={{ width: '22px', height: '22px' }} />
        },
        error: {
            background: '#2d0a0a',
            border: '1px solid #dc2626',
            color: '#f87171',
            icon: <XCircleIcon style={{ width: '22px', height: '22px' }} />
        },
        warning: {
            background: '#2d1f00',
            border: '1px solid #d97706',
            color: '#fbbf24',
            icon: <ExclamationTriangleIcon style={{ width: '22px', height: '22px' }} />
        },
        info: {
            background: '#0d1f3c',
            border: '1px solid #3b82f6',
            color: '#60a5fa',
            icon: <InformationCircleIcon style={{ width: '22px', height: '22px' }} />
        }
    };

    const s = styles[type];

    return (
        <div
            style={{
                background: s.background,
                border: s.border,
                color: s.color,
                position: 'fixed',
                top: '24px',
                right: '24px',
                zIndex: 9999,
                minWidth: '300px',
                maxWidth: '400px',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                animation: 'slideIn 0.3s ease'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {s.icon}
                <p style={{ fontSize: '14px', fontWeight: '500' }}>{message}</p>
            </div>
            <button
                onClick={() => { setVisible(false); if (onClose) onClose(); }}
                style={{ color: s.color, background: 'none', border: 'none', cursor: 'pointer', opacity: 0.7 }}
            >
                <XMarkIcon style={{ width: '18px', height: '18px' }} />
            </button>
        </div>
    );
}