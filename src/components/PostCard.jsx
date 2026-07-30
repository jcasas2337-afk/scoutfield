import { usePublications } from '../store.jsx'
import { useLang } from '../i18n.jsx'

const initials = (name) => (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
const avatarColors = { club: 'bg-[#1D9E75]', athlete: 'bg-[#2C2C2C]', rep: 'bg-[#185FA5]' }

export default function PostCard({ post }) {
  const { removePost } = usePublications()
  const { t } = useLang()
  const own = post.type === 'user-post' && post.id
  return (
    <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-3">
          <div className={`w-[46px] h-[46px] rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0 ${avatarColors[post.kind] || 'bg-gray-400'}`}>
            {initials(post.name)}
          </div>
          <div>
            <p className="text-[15px] font-semibold text-[#111] leading-tight">{post.name}</p>
            <p className="text-[13px] text-[#888] leading-tight">{[post.role, post.time || 'Ahora'].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        {own && (
          <button
            onClick={() => { if (window.confirm(t('g_delete_confirm'))) removePost(post.id) }}
            className="text-xs font-medium text-red-600 hover:bg-red-50 rounded px-2 py-1 flex-shrink-0 transition-colors"
          >
            {t('g_delete')}
          </button>
        )}
      </div>
      {post.content && <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>}
      {post.images && post.images.length > 0 && (
        <div className={`grid gap-1.5 mt-3 ${post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {post.images.map((url, i) => <img key={i} src={url} alt="" className="w-full h-56 object-cover rounded-lg border border-gray-100" />)}
        </div>
      )}
    </div>
  )
}
