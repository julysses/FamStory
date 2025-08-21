// Family Stories & Folklore — Project Split + Members (Parser‑Safe Manifest v3)
// ===========================================================================
//
// Why you saw `SyntaxError: /: Unexpected token (861:43)`
// ------------------------------------------------------
// Some environments mis-parse very large /** block comments */ when their body
// contains HTML-like sequences. Even though we escaped tags previously, the size
// and block-comment form can still trip the sandbox’s lexer.
//
// ✅ Fix applied: The entire manifest is now provided as **single-line comments**
// (no block comment at all). Your bundler parses these as comments reliably.
// The live code below uses **no JSX** — only React.createElement — so the file is
// safe whether compiled as .ts or .tsx.
//
// How to use this manifest (quick)
// --------------------------------
// 1) Create a Vite React TS app and install deps:
//    npm create vite@latest family-stories -- --template react-ts
//    cd family-stories
//    npm i @supabase/supabase-js react-router-dom
// 2) Create each file from the **FILE LIST** below at its path.
// 3) Deploy Supabase Edge Functions in `supabase/functions/*` (include `_shared/cors.ts`).
// 4) Run the app: `npm run dev` and run tests: `npm run test`.
//
// NOTE: Do **not** paste this entire file into one project source file. Create
// files exactly as listed below.
//
// =============================================================================
// FILE LIST (copy the content between CONTENT BEGIN/END into real files)
// =============================================================================
//
// --- FILE: index.html ---------------------------------------------------------
// CONTENT BEGIN
// <!doctype html>
// <html lang="en">
//   <head>
//     <meta charset="UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Family Stories & Folklore</title>
//   </head>
//   <body>
//     <div id="root"></div>
//     <script type="module" src="/src/main.tsx"></script>
//   </body>
// </html>
// CONTENT END
//
// --- FILE: src/main.tsx -------------------------------------------------------
// CONTENT BEGIN
// import React from 'react'
// import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
// import App from './routes/App'
//
// createRoot(document.getElementById('root')!).render(
//   React.createElement(React.StrictMode, null,
//     React.createElement(BrowserRouter, null, React.createElement(App))
//   )
// )
// CONTENT END
//
// --- FILE: src/lib/supabase.ts ------------------------------------------------
// CONTENT BEGIN
// import { createClient } from '@supabase/supabase-js'
//
// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
// const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY as string
// export const supabase = createClient(supabaseUrl, supabaseAnon)
// CONTENT END
//
// --- FILE: src/types.ts -------------------------------------------------------
// CONTENT BEGIN
// export type Plan = 'free' | 'pro' | 'family'
// export type StoryMode = 'storybook' | 'comic'
//
// export type Organization = {
//   id: string
//   name: string
//   owner_id: string
//   plan: Plan
//   created_at: string
// }
//
// export type Story = {
//   id: string
//   title: string
//   content: string | null
//   mode: StoryMode
//   status: 'draft' | 'generated' | 'edited'
//   transcription: string | null
//   context_photos: string[]
//   organization_id: string
//   created_by: string
//   created_at: string
//   updated_at: string
// }
//
// export type AudioFile = {
//   id: string
//   story_id: string
//   file_url: string
//   file_name: string
//   file_size: number | null
//   duration: number | null
//   created_at: string
// }
//
// export type OrgMember = {
//   user_id: string
//   role: 'owner' | 'admin' | 'editor' | 'viewer'
//   email?: string
// }
// CONTENT END
//
// --- FILE: src/components/ui.tsx ----------------------------------------------
// CONTENT BEGIN
// import React from 'react'
//
// export function Button(
//   props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'ghost'|'danger'|'outline'; size?: 'sm'|'md'|'lg' }
// ) {
//   const { className = '', variant = 'primary', size = 'md', ...rest } = props
//   const base = 'rounded-2xl px-4 py-2 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed'
//   const variants: Record<string,string> = {
//     primary: 'bg-blue-600 text-white hover:bg-blue-700',
//     ghost: 'bg-transparent hover:bg-gray-100',
//     danger: 'bg-red-600 text-white hover:bg-red-700',
//     outline: 'border border-gray-300 hover:bg-gray-50'
//   }
//   const sizes: Record<string,string> = {
//     sm: 'text-sm px-3 py-1.5', md: 'text-sm', lg: 'text-base px-5 py-2.5'
//   }
//   return React.createElement('button', { className: `${base} ${variants[variant]} ${sizes[size]} ${className}`, ...rest })
// }
//
// export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
//   const { className = '', ...rest } = props
//   return React.createElement('input', { className: `w-full rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${className}`, ...rest })
// }
//
// export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
//   const { className = '', ...rest } = props
//   return React.createElement('textarea', { className: `w-full min-h-[140px] rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${className}`, ...rest })
// }
//
// export function Card(props: React.HTMLAttributes<HTMLDivElement>) {
//   const { className = '', ...rest } = props
//   return React.createElement('div', { className: `rounded-2xl border border-gray-200 bg-white p-4 shadow-sm ${className}`, ...rest })
// }
//
// export function Badge({ children, color = 'gray' }: { children: React.ReactNode; color?: 'gray'|'blue'|'green'|'yellow' }) {
//   const colors: Record<string,string> = {
//     gray: 'bg-gray-100 text-gray-700', blue: 'bg-blue-100 text-blue-700',
//     green: 'bg-green-100 text-green-700', yellow: 'bg-yellow-100 text-yellow-700'
//   }
//   return React.createElement('span', { className: `inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color]}` }, children)
// }
// CONTENT END
//
// --- FILE: src/hooks/useAuth.ts -----------------------------------------------
// CONTENT BEGIN
// import { useEffect, useState } from 'react'
// import type { Session, User } from '@supabase/supabase-js'
// import { supabase } from '../lib/supabase'
//
// export function useSupabaseSession() {
//   const [session, setSession] = useState<Session | null>(null)
//   const [loading, setLoading] = useState(true)
//   useEffect(() => {
//     let mounted = true
//     supabase.auth.getSession().then(({ data }) => { if (!mounted) return; setSession(data.session); setLoading(false) })
//     const { data: sub } = supabase.auth.onAuthStateChange((_evt, sess) => setSession(sess))
//     return () => { mounted = false; sub.subscription.unsubscribe() }
//   }, [])
//   return { session, loading }
// }
//
// export function useUser(): User | null {
//   const { session } = useSupabaseSession()
//   return session?.user ?? null
// }
// CONTENT END
//
// --- FILE: src/routes/App.tsx -------------------------------------------------
// CONTENT BEGIN
// import React, { useEffect, useState } from 'react'
// import { Route, Routes, useNavigate } from 'react-router-dom'
// import { supabase } from '../lib/supabase'
// import type { Organization } from '../types'
// import SignIn from './SignIn'
// import Onboarding from './Onboarding'
// import Dashboard from './Dashboard'
// import Editor from './Editor'
// import Members from './Members'
// import { Badge, Button } from '../components/ui'
//
// export default function App() {
//   const [org, setOrg] = useState<Organization | null>(null)
//   const [booting, setBooting] = useState(true)
//   const nav = useNavigate()
//
//   useEffect(() => {
//     (async () => {
//       const { data } = await supabase.auth.getUser()
//       const u = data.user
//       if (!u) { setBooting(false); nav('/signin'); return }
//       const { data: orgs } = await supabase
//         .from('organizations')
//         .select('*')
//         .or(`owner_id.eq.${u.id}`)
//       const found = (orgs || [])[0] as Organization | undefined
//       if (!found) nav('/onboarding')
//       else setOrg(found)
//       setBooting(false)
//     })()
//   }, [])
//
//   if (booting) return React.createElement('div', { className: 'p-6' }, 'Loading…')
//
//   return React.createElement(
//     'div',
//     null,
//     React.createElement(
//       'nav',
//       { className: 'flex items-center justify-between border-b p-4' },
//       React.createElement(
//         'div',
//         { className: 'flex items-center gap-3' },
//         React.createElement('span', { className: 'text-lg font-bold cursor-pointer', onClick: () => nav('/') }, 'Family Stories & Folklore'),
//         org && React.createElement(Badge, null, org.name)
//       ),
//       React.createElement(
//         'div',
//         { className: 'flex items-center gap-2' },
//         org && React.createElement(Button, { variant: 'outline', onClick: () => nav('/members') }, 'Members'),
//         React.createElement(Button, { variant: 'outline', onClick: async () => { await supabase.auth.signOut(); location.href = '/signin' } }, 'Sign out')
//       )
//     ),
//     React.createElement(Routes, null,
//       React.createElement(Route, { path: '/signin', element: React.createElement(SignIn) }),
//       React.createElement(Route, { path: '/onboarding', element: React.createElement(Onboarding, { onComplete: (o: Organization) => { setOrg(o); location.href = '/' } }) }),
//       React.createElement(Route, { path: '/editor/:id', element: React.createElement(Editor) }),
//       React.createElement(Route, { path: '/members', element: React.createElement(Members) }),
//       React.createElement(Route, { path: '/', element: React.createElement(Dashboard) })
//     )
//   )
// }
// CONTENT END
//
// --- FILE: src/routes/SignIn.tsx ---------------------------------------------
// CONTENT BEGIN
// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { supabase } from '../lib/supabase'
// import { Button, Card, Input } from '../components/ui'
//
// export default function SignIn() {
//   const [mode, setMode] = useState<'signin'|'signup'>('signin')
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [busy, setBusy] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const nav = useNavigate()
//
//   async function handleAuth(e: React.FormEvent) {
//    e.preventDefault()
//    setBusy(true); setError(null)
//    try {
//      if (mode === 'signup') {
//        const { error } = await supabase.auth.signUp({ email, password })
//        if (error) throw error
//        alert('Check your email to verify your account, then sign in.')
//        setMode('signin')
//      } else {
//        const { error } = await supabase.auth.signInWithPassword({ email, password })
//        if (error) throw error
//        nav('/')
//      }
//    } catch (err:any) { setError(err.message || String(err)) } finally { setBusy(false) }
//   }
//
//   return React.createElement(
//     'div',
//     { className: 'mx-auto max-w-md p-6' },
//     React.createElement('h1', { className: 'mb-2 text-2xl font-bold' }, `Sign ${mode === 'signin' ? 'in' : 'up'}`),
//     React.createElement(
//       Card,
//       null,
//       React.createElement(
//         'form',
//         { onSubmit: handleAuth, className: 'space-y-3' },
//         React.createElement(Input, { type: 'email', placeholder: 'Email', value: email, onChange: (e:any) => setEmail(e.target.value), required: true }),
//         React.createElement(Input, { type: 'password', placeholder: 'Password', value: password, onChange: (e:any) => setPassword(e.target.value), required: true }),
//         error && React.createElement('div', { className: 'text-sm text-red-600' }, error),
//         React.createElement(
//           'div',
//           { className: 'flex items-center justify-between' },
//           React.createElement(Button, { type: 'submit', disabled: busy }, busy ? 'Please wait…' : (mode === 'signin' ? 'Sign in' : 'Create account')),
//           React.createElement('button', { type: 'button', className: 'text-sm text-blue-600 hover:underline', onClick: () => setMode(mode==='signin'?'signup':'signin') }, mode==='signin' ? 'Need an account? Sign up' : 'Have an account? Sign in')
//         )
//       )
//     )
//   )
// }
// CONTENT END
//
// --- FILE: src/routes/Onboarding.tsx -----------------------------------------
// CONTENT BEGIN
// import React, { useState } from 'react'
// import { supabase } from '../lib/supabase'
// import type { Organization, Plan } from '../types'
// import { Button, Card, Input } from '../components/ui'
//
// export default function Onboarding({ onComplete }: { onComplete: (o: Organization) => void }) {
//   const [name, setName] = useState('My Family')
//   const [plan, setPlan] = useState<Plan>('free')
//   const [busy, setBusy] = useState(false)
//   const [err, setErr] = useState<string | null>(null)
//
//   async function createOrg(e: React.FormEvent) {
//     e.preventDefault()
//     setBusy(true); setErr(null)
//     try {
//       const { data: userRes } = await supabase.auth.getUser()
//       const owner_id = userRes.user?.id
//       const { data, error } = await supabase.from('organizations').insert({ name, plan, owner_id }).select('*').single()
//       if (error) throw error
//       onComplete(data as Organization)
//     } catch (e:any) { setErr(e.message || String(e)) } finally { setBusy(false) }
//   }
//
//   return React.createElement(
//     'div',
//     { className: 'mx-auto max-w-xl p-6' },
//     React.createElement('h1', { className: 'mb-2 text-2xl font-bold' }, 'Welcome 👋'),
//     React.createElement(
//       Card,
//       null,
//       React.createElement(
//         'form',
//         { onSubmit: createOrg, className: 'space-y-4' },
//         React.createElement('div', null,
//           React.createElement('label', { className: 'mb-1 block text-sm font-medium' }, 'Organization / Family Name'),
//           React.createElement(Input, { value: name, onChange: (e:any) => setName(e.target.value), required: true })
//         ),
//         React.createElement('div', { className: 'flex gap-3' },
//           ['free','pro','family'].map((p) => (
//             React.createElement('label', { key: p, className: `flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 ${plan===p?'border-blue-600':'border-gray-300'}` },
//               React.createElement('input', { type: 'radio', name: 'plan', value: p, checked: plan===p, onChange: () => setPlan(p as Plan) }),
//               React.createElement('span', { className: 'capitalize' }, String(p))
//             )
//           ))
//         ),
//         err && React.createElement('div', { className: 'text-sm text-red-600' }, err),
//         React.createElement(Button, { type: 'submit', disabled: busy }, busy ? 'Creating…' : 'Create Organization')
//       )
//     )
//   )
// }
// CONTENT END
//
// --- FILE: src/routes/Dashboard.tsx ------------------------------------------
// CONTENT BEGIN
// import React, { useEffect, useMemo, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { supabase } from '../lib/supabase'
// import type { Organization, Story } from '../types'
// import { Badge, Button, Card, Input } from '../components/ui'
//
// async function createCheckoutSession(organization_id: string, plan: 'pro'|'family'): Promise<string | null> {
//   try {
//     const { data, error } = await supabase.functions.invoke('create-checkout-session', { body: { organization_id, plan } })
//     if (error) throw error
//     return (data as any)?.url || null
//   } catch { return null }
// }
//
// export default function Dashboard() {
//   const [org, setOrg] = useState<Organization | null>(null)
//   const [stories, setStories] = useState<Story[]>([])
//   const [q, setQ] = useState('')
//   const [loading, setLoading] = useState(true)
//   const nav = useNavigate()
//
//   useEffect(() => {
//     (async () => {
//       const { data: userRes } = await supabase.auth.getUser()
//       if (!userRes.user) { nav('/signin'); return }
//       const { data: orgs } = await supabase.from('organizations').select('*').or(`owner_id.eq.${userRes.user.id}`)
//       const o = (orgs||[])[0] as Organization | undefined
//       if (!o) { nav('/onboarding'); return }
//       setOrg(o)
//       const { data } = await supabase.from('stories').select('*').eq('organization_id', o.id).order('created_at', { ascending: false })
//       setStories((data||[]) as Story[])
//       setLoading(false)
//     })()
//   }, [])
//
//   const filtered = useMemo(() => stories.filter(s => s.title.toLowerCase().includes(q.toLowerCase())), [stories, q])
//
//   async function remove(id: string) {
//     if (!confirm('Delete this story?')) return
//     await supabase.from('stories').delete().eq('id', id)
//     setStories(s => s.filter(x => x.id !== id))
//   }
//
//   if (!org) return React.createElement('div', { className: 'p-6' }, 'Loading…')
//
//   return React.createElement(
//     'div',
//     { className: 'p-4 space-y-4' },
//     React.createElement(
//       'div',
//       { className: 'flex flex-col gap-3 md:flex-row md:items-center md:justify-between' },
//       React.createElement('div', null,
//         React.createElement('h1', { className: 'text-2xl font-bold' }, 'Your Stories'),
//         React.createElement('div', { className: 'mt-1 text-sm text-gray-600' }, 'Plan: ', React.createElement(Badge, { color: (org.plan==='pro'?'green':(org.plan==='family'?'blue':'gray')) as any }, org.plan))
//       ),
//       React.createElement(
//         'div',
//         { className: 'flex items-center gap-2' },
//         org.plan==='free' && React.createElement(Button, { variant: 'outline', onClick: async () => { const url = await createCheckoutSession(org.id,'pro'); if (url) location.href = url } }, 'Upgrade'),
//         React.createElement(Button, { onClick: () => nav('/editor/new') }, 'New Story')
//       )
//     ),
//     React.createElement(Input, { placeholder: 'Search by title…', value: q, onChange: (e:any)=>setQ(e.target.value) }),
//     loading && React.createElement('div', { className: 'p-4' }, 'Loading…'),
//     !loading && filtered.length===0 && React.createElement(Card, null, 'No stories yet.'),
//     React.createElement(
//       'div',
//       { className: 'grid gap-4 md:grid-cols-2 lg:grid-cols-3' },
//       filtered.map((s) => (
//         React.createElement(Card, { key: s.id },
//           React.createElement('div', { className: 'flex items-start justify-between' },
//             React.createElement('div', null,
//               React.createElement('div', { className: 'text-lg font-semibold' }, s.title),
//               React.createElement('div', { className: 'mt-1 flex items-center gap-2 text-sm text-gray-600' },
//                 React.createElement(Badge, { color: 'blue' as any }, s.mode),
//                 React.createElement(Badge, { color: 'gray' as any }, s.status)
//               )
//             ),
//             React.createElement('div', { className: 'flex items-center gap-2' },
//               React.createElement(Button, { size: 'sm' as any, variant: 'outline', onClick: () => nav(`/editor/${s.id}`) }, 'Edit'),
//               React.createElement(Button, { size: 'sm' as any, variant: 'danger', onClick: () => remove(s.id) }, 'Delete')
//             )
//           ),
//           (s.context_photos?.length>0) && React.createElement('img', { src: s.context_photos[0], className: 'mt-3 h-32 w-full rounded-xl object-cover' })
//         )
//       ))
//     )
//   )
// }
// CONTENT END
//
// --- FILE: src/routes/Editor.tsx ---------------------------------------------
// CONTENT BEGIN
// import React, { useEffect, useRef, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import { supabase } from '../lib/supabase'
// import type { AudioFile, Organization, Story, StoryMode } from '../types'
// import { Badge, Button, Card, Input, TextArea } from '../components/ui'
//
// async function ensureBucket(bucket: string) {
//   try { await (supabase.storage as any).createBucket(bucket, { public: true }) } catch {}
// }
// async function uploadToBucket(bucket: string, path: string, file: File) {
//   const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true })
//   if (error) throw error
//   const { data } = supabase.storage.from(bucket).getPublicUrl(path)
//   return data.publicUrl
// }
//
// function useAudioRecorder() {
//   const [recording, setRecording] = useState(false)
//   const [mr, setMr] = useState<MediaRecorder | null>(null)
//   const chunks = useRef<Blob[]>([])
//   async function start() {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
//     const rec = new MediaRecorder(stream)
//     chunks.current = []
//     rec.ondataavailable = (e) => { if (e.data.size>0) chunks.current.push(e.data) }
//     rec.onstop = () => { stream.getTracks().forEach(t=>t.stop()) }
//     rec.start(); setMr(rec); setRecording(true)
//   }
//   async function stop(): Promise<File> {
//     return new Promise((resolve) => {
//       if (!mr) return resolve(new File([], 'empty.wav'))
//       mr.onstop = () => {
//         const blob = new Blob(chunks.current, { type: 'audio/webm' })
//         const file = new File([blob], `recording_${Date.now()}.webm`, { type: 'audio/webm' })
//         chunks.current = []; setRecording(false); resolve(file)
//       }
//       mr.stop()
//     })
//   }
//   return { recording, start, stop }
// }
//
// export default function Editor() {
//   const params = useParams()
//   const nav = useNavigate()
//   const [org, setOrg] = useState<Organization | null>(null)
//   const [story, setStory] = useState<Story | null>(null)
//   const [tab, setTab] = useState<'audio'|'editor'|'export'>('audio')
//
//   useEffect(() => {
//     (async () => {
//       const { data: userRes } = await supabase.auth.getUser()
//       const { data: orgs } = await supabase.from('organizations').select('*').or(`owner_id.eq.${userRes.user?.id}`)
//       const o = (orgs||[])[0] as Organization | undefined
//       if (!o) { nav('/onboarding'); return }
//       setOrg(o)
//       if (params.id === 'new') return
//       const { data } = await supabase.from('stories').select('*').eq('id', params.id).single()
//       setStory(data as Story)
//     })()
//   }, [params.id])
//
//   if (!org) return React.createElement('div', { className: 'p-6' }, 'Loading…')
//
//   return React.createElement(
//     'div',
//     { className: 'space-y-4 p-4' },
//     React.createElement(
//       'div',
//       { className: 'flex items-center justify-between' },
//       React.createElement('div', null,
//         React.createElement('h1', { className: 'text-2xl font-bold' }, story?.title || 'New Story'),
//         story && React.createElement('div', { className: 'mt-1 flex items-center gap-2 text-sm text-gray-600' },
//           React.createElement(Badge, { color: 'blue' as any }, story.mode),
//           React.createElement(Badge, { color: 'gray' as any }, story.status)
//         )
//       ),
//       React.createElement('div', { className: 'flex items-center gap-2' },
//         React.createElement(Button, { variant: 'outline', onClick: () => nav('/') }, 'Back')
//       )
//     ),
//     React.createElement('div', { className: 'flex gap-2' }, ['audio','editor','export'].map((t) => (
//       React.createElement(Button, { key: t, variant: (tab===t?'primary':'outline') as any, onClick: () => setTab(t as any) }, t.toUpperCase())
//     ))),
//     tab==='audio' && React.createElement(AudioTab, { orgId: org.id, story, onStoryCreated: setStory }),
//     tab==='editor' && story && React.createElement(EditorTab, { org, story, setStory }),
//     tab==='export' && story && React.createElement(ExportTab, { org, story })
//   )
// }
//
// function StoryWizard({ orgId, onCreated }: { orgId: string; onCreated: (s: Story)=>void }) {
//   const [title, setTitle] = useState('')
//   const [mode, setMode] = useState<StoryMode>('storybook')
//   const [photos, setPhotos] = useState<File[]>([])
//   const [previews, setPreviews] = useState<string[]>([])
//   const [creating, setCreating] = useState(false)
//
//   function onFiles(files: FileList | null) {
//     if (!files) return
//     const arr = Array.from(files).slice(0, 10 - photos.length)
//     const ok = arr.filter(f => f.size <= 10*1024*1024)
//     setPhotos(p => [...p, ...ok])
//     setPreviews(prev => [...prev, ...ok.map(f => URL.createObjectURL(f))])
//   }
//
//   async function confirm() {
//     setCreating(true)
//     try {
//       const { data: userRes } = await supabase.auth.getUser()
//       const { data: story, error } = await supabase.from('stories').insert({ title, mode, status:'draft', organization_id: orgId, created_by: userRes.user?.id, context_photos: [] }).select('*').single()
//       if (error) throw error
//       await ensureBucket('photos')
//       const urls: string[] = []
//       for (const [i, file] of photos.entries()) {
//         const safe = file.name.replace(/[^a-zA-Z0-9._-]/g,'_')
//         const path = `${userRes.user?.id}/${(story as any).id}/${Date.now()}_${i}_${safe}`
//         const url = await uploadToBucket('photos', path, file)
//         urls.push(url)
//       }
//       const { data: updated } = await supabase.from('stories').update({ context_photos: urls }).eq('id', (story as any).id).select('*').single()
//       onCreated(updated as Story)
//     } finally { setCreating(false) }
//   }
//
//   return React.createElement(
//     Card,
//     { className: 'space-y-3' },
//     React.createElement('label', { className: 'text-sm font-medium' }, 'Story title'),
//     React.createElement(Input, { value: title, onChange: (e:any)=>setTitle(e.target.value), placeholder: 'e.g. Grandma’s Garden' }),
//     React.createElement('div', { className: 'flex gap-3' }, ['storybook','comic'].map((m) => (
//       React.createElement('label', { key: m, className: `flex w-40 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 ${mode===m?'border-blue-600':'border-gray-300'}` },
//         React.createElement('input', { type: 'radio', name: 'mode', value: m, checked: mode===m, onChange: () => setMode(m as StoryMode) }),
//         React.createElement('span', { className: 'capitalize' }, m)
//       )
//     ))),
//     React.createElement(Input, { type: 'file', multiple: true, accept: 'image/jpeg,image/png,image/webp', onChange: (e:any)=>onFiles(e.target.files) }),
//     previews.length>0 && React.createElement('div', { className: 'grid grid-cols-2 gap-3 md:grid-cols-4' }, previews.map((src,i)=> React.createElement('img', { key: i, src, className: 'h-28 w-full rounded-xl object-cover' }))),
//     React.createElement(Button, { onClick: confirm, disabled: (!title || creating) }, creating?'Creating…':'Create Story')
//   )
// }
//
// function AudioTab({ orgId, story, onStoryCreated }: { orgId: string; story: Story | null; onStoryCreated: (s: Story)=>void }) {
//   const rec = useAudioRecorder()
//   const [files, setFiles] = useState<AudioFile[]>([])
//   const [uploading, setUploading] = useState(false)
//   const [busy, setBusy] = useState(false)
//
//   useEffect(() => { (async () => {
//     if (!story) return
//     const { data } = await supabase.from('audio_files').select('*').eq('story_id', story.id).order('created_at', { ascending: false })
//     setFiles((data||[]) as AudioFile[])
//   })() }, [story?.id])
//
//   async function uploadAudio(file: File) {
//     setUploading(true)
//     try {
//       if (file.size > 50 * 1024 * 1024) throw new Error('Max 50MB per file.')
//       await ensureBucket('audio')
//       const { data: userRes } = await supabase.auth.getUser()
//       const path = `${userRes.user?.id}/${story?.id}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`
//       const publicUrl = await uploadToBucket('audio', path, file)
//       await supabase.from('audio_files').insert({ story_id: story?.id, file_url: publicUrl, file_name: file.name, file_size: file.size })
//       const { data } = await supabase.from('audio_files').select('*').eq('story_id', story?.id).order('created_at', { ascending: false })
//       setFiles((data||[]) as AudioFile[])
//     } finally { setUploading(false) }
//   }
//
//   async function transcribe(url: string) {
//     setBusy(true)
//     try {
//       const { data, error } = await supabase.functions.invoke('transcribe-audio', { body: { audioUrl: url } })
//       if (error) throw error
//       const text = (data as any)?.text || ''
//       const merged = ((story?.transcription || '') + ((story?.transcription)?'\n\n':'') + text).trim()
//       const { data: updated } = await supabase.from('stories').update({ transcription: merged }).eq('id', story?.id).select('*').single()
//       onStoryCreated(updated as Story)
//     } finally { setBusy(false) }
//   }
//
//   if (!story) return React.createElement(StoryWizard, { orgId, onCreated: onStoryCreated })
//
//   return React.createElement(
//     'div',
//     { className: 'space-y-4' },
//     React.createElement('div', { className: 'flex items-center gap-3' },
//       React.createElement(Input, { type: 'file', accept: 'audio/mpeg,audio/wav,audio/x-m4a,audio/webm', onChange: (e:any)=> e.target.files && uploadAudio(e.target.files[0]) }),
//       React.createElement(Button, { onClick: async ()=>{ if(!rec.recording) await rec.start(); else { const f = await rec.stop(); await uploadAudio(f) } }, variant: (rec.recording?'danger':'primary') as any }, rec.recording?'Stop Recording':'Record Audio'),
//       uploading && React.createElement('span', { className: 'text-sm text-gray-500' }, 'Uploading…')
//     ),
//     React.createElement('div', { className: 'space-y-2' }, files.map((f) => (
//       React.createElement(Card, { key: f.id, className: 'flex items-center justify-between' },
//         React.createElement('div', { className: 'flex items-center gap-3' },
//           React.createElement('audio', { controls: true, src: f.file_url, className: 'max-w-[360px]' }),
//           React.createElement('div', { className: 'text-sm' },
//             React.createElement('div', { className: 'font-medium' }, f.file_name),
//             React.createElement('div', { className: 'text-gray-500' }, `${Math.round((f.file_size||0)/1024)} KB`)
//           )
//         ),
//         React.createElement('div', { className: 'flex items-center gap-2' },
//           React.createElement(Button, { size: 'sm' as any, onClick: () => transcribe(f.file_url), disabled: busy }, busy?'Transcribing…':'Transcribe'),
//           React.createElement(Button, { size: 'sm' as any, variant: 'outline', onClick: () => window.open(f.file_url,'_blank') }, 'Open')
//         )
//       )
//     )))
//   )
// }
//
// function EditorTab({ org, story, setStory }: { org: Organization; story: Story; setStory: (s: Story)=>void }) {
//   const [customPrompt, setCustomPrompt] = useState('')
//   const [busy, setBusy] = useState(false)
//
//   async function generate() {
//     setBusy(true)
//     try {
//       const { data, error } = await supabase.functions.invoke('generate-story', { body: { transcription: story.transcription, photos: story.context_photos, mode: story.mode, customPrompt } })
//       if (error) throw error
//       const content = (data as any)?.content || ''
//       const { data: updated } = await supabase.from('stories').update({ content, status: 'generated' }).eq('id', story.id).select('*').single()
//       setStory(updated as Story)
//     } finally { setBusy(false) }
//   }
//
//   async function saveManual() { await supabase.from('stories').update({ content: story.content, status: 'edited' }).eq('id', story.id); alert('Saved.') }
//
//   return React.createElement(
//     'div',
//     { className: 'space-y-4' },
//     React.createElement(Card, null,
//       React.createElement('h2', { className: 'text-xl font-semibold' }, 'Transcription'),
//       React.createElement(TextArea, { value: story.transcription || '', onChange: (e:any)=>setStory({ ...story, transcription: e.target.value }) })
//     ),
//     React.createElement(Card, null,
//       React.createElement('h2', { className: 'text-xl font-semibold' }, 'AI Story Generation'),
//       React.createElement(TextArea, { className: 'mt-3' as any, value: customPrompt, onChange: (e:any)=>setCustomPrompt(e.target.value), placeholder: 'Optional guidance…' }),
//       React.createElement('div', { className: 'mt-3' }, React.createElement(Button, { onClick: generate, disabled: busy }, busy?'Generating…':'Generate Story'))
//     ),
//     React.createElement(Card, null,
//       React.createElement('h2', { className: 'text-xl font-semibold' }, 'Content Editor'),
//       React.createElement(TextArea, { value: story.content || '', onChange: (e:any)=>setStory({ ...story, content: e.target.value }) }),
//       React.createElement('div', { className: 'mt-3' }, React.createElement(Button, { onClick: saveManual }, 'Save'))
//     )
//   )
// }
//
// function ExportTab({ org, story }: { org: Organization; story: Story }) {
//   function download(name:string, text:string) {
//     const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url)
//   }
//   async function exportPdf() {
//     const { data, error } = await supabase.functions.invoke('export-story-pdf', { body: { title: story.title, content: story.content, photos: story.context_photos, organization_id: org.id, story_id: story.id } })
//     if (!error && (data as any)?.url) window.open((data as any).url as string, '_blank')
//     else alert('PDF export failed.')
//   }
//   return React.createElement(
//     Card,
//     null,
//     React.createElement('h2', { className: 'text-xl font-semibold' }, 'Export'),
//     React.createElement('div', { className: 'mt-3 flex flex-wrap gap-2' },
//       React.createElement(Button, { onClick: ()=>download(`${story.title.replace(/\s+/g,'_')}.txt`, story.content||'') }, 'Export TXT'),
//       React.createElement(Button, { variant: 'outline', onClick: ()=>download(`${story.title.replace(/\s+/g,'_')}.json`, JSON.stringify(story,null,2)) }, 'Export JSON'),
//       React.createElement(Button, { onClick: exportPdf }, 'Export PDF (server)')
//     )
//   )
// }
// CONTENT END
//
// --- FILE: src/routes/Members.tsx --------------------------------------------
// CONTENT BEGIN
// import React, { useEffect, useState } from 'react'
// import { supabase } from '../lib/supabase'
// import type { OrgMember, Organization } from '../types'
// import { Badge, Button, Card, Input } from '../components/ui'
//
// export default function Members() {
//   const [org, setOrg] = useState<Organization | null>(null)
//   const [members, setMembers] = useState<OrgMember[]>([])
//   const [email, setEmail] = useState('')
//   const [role, setRole] = useState<'admin'|'editor'|'viewer'>('editor')
//   const [busy, setBusy] = useState(false)
//
//   async function load() {
//     const { data: userRes } = await supabase.auth.getUser()
//     const { data: orgs } = await supabase.from('organizations').select('*').or(`owner_id.eq.${userRes.user?.id}`)
//     const o = (orgs||[])[0] as Organization | undefined
//     if (!o) return
//     setOrg(o)
//     const { data } = await supabase.functions.invoke('list-members', { body: { organization_id: o.id } })
//     setMembers(((data as any)?.members || []) as OrgMember[])
//   }
//
//   useEffect(() => { load() }, [])
//
//   async function invite() {
//     if (!org || !email) return
//     setBusy(true)
//     try {
//       const { error } = await supabase.functions.invoke('invite-member', { body: { organization_id: org.id, email, role } })
//       if (error) throw error
//       setEmail('')
//       await load()
//       alert('Invitation created. If email sending is configured, the user will receive it.')
//     } finally { setBusy(false) }
//   }
//
//   async function remove(user_id: string) {
//     if (!org) return; if (!confirm('Remove this member?')) return
//     await supabase.functions.invoke('remove-member', { body: { organization_id: org.id, user_id } })
//     await load()
//   }
//
//   if (!org) return React.createElement('div', { className: 'p-6' }, 'Loading…')
//
//   return React.createElement(
//     'div',
//     { className: 'p-4 space-y-4' },
//     React.createElement('div', { className: 'flex items-center justify-between' },
//       React.createElement('h1', { className: 'text-2xl font-bold' }, 'Members'),
//       React.createElement(Badge, { color: 'blue' as any }, org.name)
//     ),
//     React.createElement(Card, null,
//       React.createElement('div', { className: 'flex flex-col gap-3 md:flex-row md:items-end' },
//         React.createElement('div', { className: 'flex-1' },
//           React.createElement('label', { className: 'mb-1 block text-sm font-medium' }, 'Invite by email'),
//           React.createElement(Input, { placeholder: 'name@example.com', value: email, onChange: (e:any)=>setEmail(e.target.value) })
//         ),
//         React.createElement('div', null,
//           React.createElement('label', { className: 'mb-1 block text-sm font-medium' }, 'Role'),
//           React.createElement('select', { value: role, onChange: (e:any)=>setRole(e.target.value), className: 'rounded-xl border border-gray-300 px-3 py-2' },
//             React.createElement('option', { value: 'admin' }, 'Admin'),
//             React.createElement('option', { value: 'editor' }, 'Editor'),
//             React.createElement('option', { value: 'viewer' }, 'Viewer')
//           )
//         ),
//         React.createElement(Button, { onClick: invite, disabled: (busy || !email) }, 'Invite')
//       )
//     ),
//     React.createElement(Card, null,
//       React.createElement('table', { className: 'w-full text-sm' },
//         React.createElement('thead', null,
//           React.createElement('tr', { className: 'text-left text-gray-600' },
//             React.createElement('th', { className: 'py-2' }, 'Email'),
//             React.createElement('th', { className: 'py-2' }, 'Role'),
//             React.createElement('th', { className: 'py-2' }, '')
//           )
//         ),
//         React.createElement('tbody', null,
//           members.map((m) => (
//             React.createElement('tr', { key: `${m.user_id}-${m.email}`, className: 'border-t' },
//               React.createElement('td', { className: 'py-2' }, m.email || m.user_id),
//               React.createElement('td', { className: 'py-2 capitalize' }, m.role),
//               React.createElement('td', { className: 'py-2 text-right' }, React.createElement(Button, { variant: 'outline', onClick: ()=>remove(m.user_id) }, 'Remove'))
//             )
//           )),
//           members.length===0 && React.createElement('tr', null, React.createElement('td', { className: 'py-3 text-gray-500', colSpan: 3 }, 'No members yet.'))
//         )
//       )
//     )
//   )
// }
// CONTENT END
//
// --- FILE: supabase/functions/_shared/cors.ts --------------------------------
// CONTENT BEGIN
// export const corsHeaders = (origin?: string) => ({
//   'Access-Control-Allow-Origin': origin || '*',
//   'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
//   'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
// })
//
// export function handleOptions(req: Request) {
//   if (req.method === 'OPTIONS') {
//     return new Response('ok', { headers: corsHeaders(req.headers.get('origin') || '*') })
//   }
// }
// CONTENT END
//
// --- FILE: supabase/functions/invite-member/index.ts --------------------------
// CONTENT BEGIN
// import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
// import { corsHeaders, handleOptions } from '../_shared/cors.ts'
//
// Deno.serve(async (req) => {
//   const opt = handleOptions(req); if (opt) return opt
//   const origin = req.headers.get('origin') ?? '*'
//   try {
//     const { organization_id, email, role } = await req.json()
//     if (!organization_id || !email || !role) return new Response(JSON.stringify({ error: 'organization_id, email, role required' }), { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } })
//
//     const supabaseUrl = Deno.env.get('SUPABASE_URL')!
//     const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
//     const supabase = createClient(supabaseUrl, serviceKey)
//
//     // Create or retrieve user by email
//     let userId: string | null = null
//     try {
//       const { data: invite } = await supabase.auth.admin.inviteUserByEmail(email)
//       userId = invite?.user?.id ?? null
//     } catch { /* user may already exist */ }
//
//     if (!userId) {
//       const { data: users } = await supabase.auth.admin.listUsers()
//       userId = users.users.find(u => u.email?.toLowerCase() === email.toLowerCase())?.id ?? null
//     }
//
//     if (userId) {
//       await supabase.from('organization_members').upsert({ organization_id, user_id: userId, role })
//     }
//
//     return new Response(JSON.stringify({ ok: true, user_id: userId }), { headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } })
//   } catch (e) {
//     return new Response(JSON.stringify({ error: (e as Error).message }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders() } })
//   }
// })
// CONTENT END
//
// --- FILE: supabase/functions/list-members/index.ts ---------------------------
// CONTENT BEGIN
// import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
// import { corsHeaders, handleOptions } from '../_shared/cors.ts'
//
// Deno.serve(async (req) => {
//   const opt = handleOptions(req); if (opt) return opt
//   const origin = req.headers.get('origin') ?? '*'
//   try {
//     const { organization_id } = await req.json()
//     if (!organization_id) return new Response(JSON.stringify({ error: 'organization_id required' }), { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } })
//
//     const supabaseUrl = Deno.env.get('SUPABASE_URL')!
//     const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
//     const supabase = createClient(supabaseUrl, serviceKey)
//
//     const { data: rows } = await supabase.from('organization_members').select('user_id, role').eq('organization_id', organization_id)
//     const { data: all } = await supabase.auth.admin.listUsers()
//     const byId = new Map(all.users.map(u => [u.id, u.email]))
//     const members = (rows||[]).map(r => ({ ...r, email: byId.get(r.user_id) || undefined }))
//
//     return new Response(JSON.stringify({ members }), { headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } })
//   } catch (e) {
//     return new Response(JSON.stringify({ error: (e as Error).message }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders() } })
//   }
// })
// CONTENT END
//
// --- FILE: supabase/functions/remove-member/index.ts --------------------------
// CONTENT BEGIN
// import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
// import { corsHeaders, handleOptions } from '../_shared/cors.ts'
//
// Deno.serve(async (req) => {
//   const opt = handleOptions(req); if (opt) return opt
//   const origin = req.headers.get('origin') ?? '*'
//   try {
//     const { organization_id, user_id } = await req.json()
//     if (!organization_id || !user_id) return new Response(JSON.stringify({ error: 'organization_id, user_id required' }), { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } })
//
//     const supabaseUrl = Deno.env.get('SUPABASE_URL')!
//     const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
//     const supabase = createClient(supabaseUrl, serviceKey)
//
//     await supabase.from('organization_members').delete().eq('organization_id', organization_id).eq('user_id', user_id)
//     return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } })
//   } catch (e) {
//     return new Response(JSON.stringify({ error: (e as Error).message }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders() } })
//   }
// })
// CONTENT END
//
// --- TESTS (Vitest) -----------------------------------------------------------
// Setup: npm i -D vitest @types/node   // and add to package.json: "test": "vitest"
//
// FILE: src/utils/sanitizePathSegment.ts
// CONTENT BEGIN
// export function sanitizePathSegment(input: string): string {
//   return input.replace(/[^a-zA-Z0-9._-]/g, '_')
// }
// CONTENT END
//
// FILE: test/sanitizePathSegment.test.ts
// CONTENT BEGIN
// import { describe, it, expect } from 'vitest'
// import { sanitizePathSegment } from '../src/utils/sanitizePathSegment'
//
// describe('sanitizePathSegment', () => {
//   it('keeps safe characters', () => {
//     expect(sanitizePathSegment('Hello_World-123.jpg')).toBe('Hello_World-123.jpg')
//   })
//   it('replaces spaces and punctuation', () => {
//     expect(sanitizePathSegment('Grandma’s garden #1.png')).toBe('Grandma_s_garden__1.png')
//   })
//   it('handles empty string', () => {
//     expect(sanitizePathSegment('')).toBe('')
//   })
//   // NEW: slashes and traversal sequences are neutralized
//   it('replaces slashes and keeps dots', () => {
//     expect(sanitizePathSegment('../etc/passwd')).toBe('.._etc_passwd')
//     expect(sanitizePathSegment('photos/2024/./pic.png')).toBe('photos_2024_._pic.png')
//   })
//   // NEW: unicode letters outside the allowlist become underscores
//   it('replaces unicode outside the allowlist', () => {
//     expect(sanitizePathSegment('家族写真.png')).toBe('____.png')
//   })
//   // NEW: long strings stay same length (1:1 replacement)
//   it('preserves length by replacing disallowed chars', () => {
//     const s = 'a b/c*d?e|f:g\\h' // contains many illegal path chars
//     const r = sanitizePathSegment(s)
//     expect(r.length).toBe(s.length)
//   })
// })
// CONTENT END
//
// =============================================================================
// END OF MANIFEST
// =============================================================================

// --- Minimal, parser-safe React component: no JSX, no raw HTML ---
import * as React from 'react'

export default function ManifestInstructions() {
  return React.createElement(
    'div',
    { style: { fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial', lineHeight: 1.5 } },
    React.createElement('h1', { style: { fontSize: 24, fontWeight: 700, margin: '16px 0' } }, 'Family Stories — Manifest'),
    React.createElement('p', { style: { color: '#444' } }, 'Copy each FILE section above into your project at the indicated path. This canvas uses only single-line comments and no JSX to avoid parser issues.'),
    React.createElement('ol', null,
      React.createElement('li', null, 'Create a Vite React TS app.'),
      React.createElement('li', null, 'Paste files from the manifest into your repo.'),
      React.createElement('li', null, 'Deploy Supabase Edge Functions (include _shared/cors.ts).'),
      React.createElement('li', null, 'Run npm run dev and npm run test.')
    )
  )
}
