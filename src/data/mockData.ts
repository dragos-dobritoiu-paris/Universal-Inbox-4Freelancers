export type Direction = 'incoming' | 'outgoing' | 'none';
export type ConvType = 'whatsapp' | 'email' | 'note';

export interface Attachment {
    name: string;
    size?: string
}

export interface EmailConv {
    id: string;
    type: 'email';
    title: string;
    updatedAt: string;
    message: { direction: Direction; content: string; timestamp: string };
    attachments?: Attachment[]
}

export interface NoteConv {
    id: string;
    type: 'note';
    title: string;
    updatedAt: string;
    message: { direction: 'none'; content: string; timestamp: string };
    attachments?: Attachment[]
}

export interface WhatsConv {
    id: string;
    type: 'whatsapp';
    title: string;
    updatedAt: string;
    messages: { direction: Exclude<Direction, 'none'>; content: string; timestamp: string }[];
    attachments?: Attachment[]
}

export type Conversation = EmailConv | NoteConv | WhatsConv;

export interface Client {
    id: string;
    userId: string;
    name: string;
    initials: string;
    avatar?: string;
    email?: string;
    phone?: string;
    lastEvent: { type: 'email' | 'whatsapp' | 'note'; at: string };
    conversations: Conversation[]
}

export interface Integration {
    type: 'whatsapp' | 'email';
    status: 'connected' | 'disconnected';
    phoneNumber?: string;
    address?: string;
    lastSync?: string | null
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    integrations: Integration[]
}

function svgAvatar(initials: string, bg = '#2563eb', fg = '#ffffff') {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><rect width='100%' height='100%' rx='12' ry='12' fill='${bg}'/><text x='50%' y='54%' font-family='Inter,Segoe UI,Arial' font-size='26' font-weight='700' text-anchor='middle' fill='${fg}'>${initials}</text></svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

export const user: User = {
    id: 'user_001',
    name: 'Alex Popescu',
    email: 'alex.popescu@freelancerhub.io',
    avatar: 'https://i.pravatar.cc/150?img=12',
    integrations: [{
        type: 'whatsapp',
        status: 'connected',
        phoneNumber: '+1 555 123 4567',
        lastSync: '2025-10-22T14:45:00Z'
    }, {type: 'email', status: 'disconnected', address: 'alex.popescu@freelancerhub.io', lastSync: null}]
};
export const clients: Client[] = [{
    id: 'cl_ava',
    userId: 'user_001',
    name: 'AvaDesign Studio',
    initials: 'AD',
    avatar: svgAvatar('AD', '#1f2937'),
    email: 'ops@avadesign.co',
    phone: '+1 415 555 1200',
    lastEvent: {type: 'email', at: '2025-10-21T17:20:00Z'},
    conversations: [{
        id: 'cv_ad_email1',
        type: 'email',
        title: 'Homepage refresh scope',
        updatedAt: '2025-10-21T17:20:00Z',
        message: {
            direction: 'incoming',
            content: 'Hi,\n\nAttaching the scope draft for the homepage refresh. Could you confirm estimates by tomorrow?\n\nThanks,\nClara',
            timestamp: '2025-10-21T17:20:00Z'
        },
        attachments: [{name: 'homepage_scope.pdf', size: '284 KB'}]
    }, {
        id: 'cv_ad_wa1',
        type: 'whatsapp',
        title: 'CTA animation idea',
        updatedAt: '2025-10-21T16:05:00Z',
        messages: [{
            direction: 'incoming',
            content: 'Could we make the CTA bounce on hover?',
            timestamp: '2025-10-21T15:55:00Z'
        }, {
            direction: 'outgoing',
            content: 'Yes, a subtle scale + shadow works well.',
            timestamp: '2025-10-21T16:05:00Z'
        }],
        attachments: []
    }, {
        id: 'cv_ad_note1',
        type: 'note',
        title: 'Kickoff notes',
        updatedAt: '2025-10-19T10:30:00Z',
        message: {
            direction: 'none',
            content: 'Goals: speed < 2s, hero A/B test, simplify pricing table.',
            timestamp: '2025-10-19T10:30:00Z'
        },
        attachments: []
    }]
}, {
    id: 'cl_nova',
    userId: 'user_001',
    name: 'Nova Labs',
    initials: 'NL',
    avatar: svgAvatar('NL', '#2563eb'),
    email: 'team@novalabs.ai',
    phone: '+44 20 7946 1234',
    lastEvent: {type: 'whatsapp', at: '2025-10-22T08:10:00Z'},
    conversations: [{
        id: 'cv_nl_wa1',
        type: 'whatsapp',
        title: 'Model API quota',
        updatedAt: '2025-10-22T08:10:00Z',
        messages: [{
            direction: 'incoming',
            content: 'We hit quota today. Can you add retry + backoff?',
            timestamp: '2025-10-22T08:05:00Z'
        }, {direction: 'outgoing', content: 'On it. I’ll deploy in an hour.', timestamp: '2025-10-22T08:10:00Z'}],
        attachments: [{name: 'quota-screenshot.png', size: '142 KB'}]
    }, {
        id: 'cv_nl_email1',
        type: 'email',
        title: 'SLA & on-call schedule',
        updatedAt: '2025-10-21T19:00:00Z',
        message: {
            direction: 'incoming',
            content: 'Hi,\n\nCould you review the draft SLA and propose an on-call schedule for CET + PST?\n\nBest,\nIlya',
            timestamp: '2025-10-21T19:00:00Z'
        },
        attachments: [{name: 'draft_sla.docx', size: '88 KB'}]
    }]
}, {
    id: 'cl_bright',
    userId: 'user_001',
    name: 'BrightPixel',
    initials: 'BP',
    avatar: svgAvatar('BP', '#059669'),
    email: 'hello@brightpixel.io',
    phone: '+49 30 1234 9876',
    lastEvent: {type: 'note', at: '2025-10-20T12:00:00Z'},
    conversations: [{
        id: 'cv_bp_note1',
        type: 'note',
        title: 'Sprint summary',
        updatedAt: '2025-10-20T12:00:00Z',
        message: {
            direction: 'none',
            content: 'Completed auth refactor; next: billing webhooks.',
            timestamp: '2025-10-20T12:00:00Z'
        },
        attachments: []
    }, {
        id: 'cv_bp_email1',
        type: 'email',
        title: 'Invoice #4321 paid',
        updatedAt: '2025-10-19T09:10:00Z',
        message: {direction: 'incoming', content: 'Payment received. Thanks!', timestamp: '2025-10-19T09:10:00Z'},
        attachments: [{name: 'receipt_4321.pdf', size: '65 KB'}]
    }]
},
    {
        id: "cl_techhive", name: "TechHive", initials: "TH", avatar: svgAvatar("TH", "#7c3aed"),
        email: "pm@techhive.dev", phone: "+1 646 555 9010",
        lastEvent: {type: "whatsapp", at: "2025-10-22T06:30:00Z"},
        conversations: [
            {
                id: "cv_th_wa1", type: "whatsapp", title: "Checkout error 500", updatedAt: "2025-10-22T06:30:00Z",
                messages: [
                    {
                        direction: "incoming",
                        content: "Seeing intermittent 500s on /checkout",
                        timestamp: "2025-10-22T06:15:00Z"
                    },
                    {direction: "outgoing", content: "Rolling back last deploy now.", timestamp: "2025-10-22T06:30:00Z"}
                ],
                attachments: [{name: "logs.txt", size: "12 KB"}]
            },
            {
                id: "cv_th_email1", type: "email", title: "Q4 roadmap milestones", updatedAt: "2025-10-21T13:45:00Z",
                message: {
                    direction: "incoming",
                    content: "Sharing the proposed Q4 milestones; need your estimates by Friday.",
                    timestamp: "2025-10-21T13:45:00Z"
                },
                attachments: [{name: "q4_milestones.xlsx", size: "108 KB"}]
            },
            {
                id: "cv_th_note1", type: "note", title: "Perf TODOs", updatedAt: "2025-10-18T17:00:00Z",
                message: {
                    direction: "none",
                    content: "Add CDN image optimization; audit bundle size.",
                    timestamp: "2025-10-18T17:00:00Z"
                },
                attachments: []
            }
        ],
        userId: "user_001"
    },
    {
        id: "cl_orion", name: "Orion Consulting", initials: "OC", avatar: svgAvatar("OC", "#dc2626"),
        email: "contact@orionconsulting.pro", phone: "+33 1 76 55 44 33",
        lastEvent: {type: "email", at: "2025-10-19T18:20:00Z"},
        conversations: [
            {
                id: "cv_oc_email1", type: "email", title: "Contract amendment v2", updatedAt: "2025-10-19T18:20:00Z",
                message: {
                    direction: "incoming",
                    content: "Please review the redlines in v2 and confirm.",
                    timestamp: "2025-10-19T18:20:00Z"
                },
                attachments: [{name: "contract_v2_redline.pdf", size: "236 KB"}]
            },
            {
                id: "cv_oc_wa1", type: "whatsapp", title: "Kickoff time (CET)", updatedAt: "2025-10-19T08:50:00Z",
                messages: [
                    {
                        direction: "incoming",
                        content: "Is 10:00 CET okay for you tomorrow?",
                        timestamp: "2025-10-19T08:45:00Z"
                    },
                    {direction: "outgoing", content: "Yes, that works.", timestamp: "2025-10-19T08:50:00Z"}
                ],
                attachments: []
            }
        ],
        userId: "user_001"
    },
    {
        id: "cl_greenleaf", name: "GreenLeaf Media", initials: "GM", avatar: svgAvatar("GM", "#0ea5e9"),
        email: "studio@greenleaf.media", phone: "+91 22 5555 0000",
        lastEvent: {type: "note", at: "2025-10-17T11:25:00Z"},
        conversations: [
            {
                id: "cv_gl_note1", type: "note", title: "Shoot checklist", updatedAt: "2025-10-17T11:25:00Z",
                message: {
                    direction: "none",
                    content: "Confirm location permit; backup SD cards; shot list A/B.",
                    timestamp: "2025-10-17T11:25:00Z"
                },
                attachments: [{name: "shot-list.pdf", size: "92 KB"}]
            },
            {
                id: "cv_gl_email1", type: "email", title: "Brief for promo video", updatedAt: "2025-10-16T07:40:00Z",
                message: {
                    direction: "incoming",
                    content: "Attaching the brief for the 30s promo; need first cut by next Wednesday.",
                    timestamp: "2025-10-16T07:40:00Z"
                },
                attachments: [{name: "promo_brief.pdf", size: "201 KB"}]
            }
        ],
        userId: "user_001"
    }];