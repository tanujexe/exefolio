import { useState } from 'react';
import { Mail, Trash2, CheckCircle2, Reply, Clock, X } from 'lucide-react';
import { updateContactStatus, deleteCollectionItem } from '../../services/cmsService';

export default function AdminContactsManager({ contacts = [], onSaved }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState(null);

  const filtered =
    filter === 'all' ? contacts : contacts.filter((c) => (c.status || 'unread') === filter);

  const handleStatus = async (id, nextStatus) => {
    try {
      await updateContactStatus(id, nextStatus);
      if (selected?.id === id) setSelected({ ...selected, status: nextStatus });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact message?')) return;
    try {
      await deleteCollectionItem('contacts', id);
      if (selected?.id === id) setSelected(null);
      setStatus({ type: 'success', text: 'Message deleted.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const formatDate = (ts) => {
    if (!ts) return 'Just now';
    if (ts.toDate) return ts.toDate().toLocaleString();
    if (ts.seconds) return new Date(ts.seconds * 1000).toLocaleString();
    return new Date(ts).toLocaleString();
  };

  return (
    <div className="space-y-5">
      {status && (
        <div className="flex items-center justify-between px-4 py-3 rounded-xl text-sm border bg-white/5 border-white/15 text-white/80">
          <span>{status.text}</span>
          <button type="button" onClick={() => setStatus(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-semibold text-white">Contact Messages</h3>
          <p className="text-xs text-white/50">
            Private inbox synced from the portfolio contact form.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['all', 'unread', 'read', 'replied'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs capitalize border transition-colors ${
                filter === f
                  ? 'bg-white text-black border-white font-medium'
                  : 'border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-2.5">
          {filtered.map((c) => {
            const st = c.status || 'unread';
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelected(c);
                  if (st === 'unread') handleStatus(c.id, 'read');
                }}
                className={`w-full text-left p-4 rounded-xl border transition-colors ${
                  selected?.id === c.id
                    ? 'border-white/30 bg-white/[0.06]'
                    : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white truncate">{c.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] capitalize ${
                      st === 'unread'
                        ? 'bg-amber-500/20 text-amber-300'
                        : st === 'replied'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {st}
                  </span>
                </div>
                <p className="text-xs text-white/50 truncate mt-0.5">{c.email}</p>
                <p className="text-xs text-white/70 truncate mt-1.5">{c.subject || c.message}</p>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="p-8 text-center rounded-xl border border-white/10 text-sm text-white/40">
              No messages in this filter.
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {selected ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h4 className="font-heading text-lg font-semibold text-white">{selected.name}</h4>
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:underline mt-0.5"
                  >
                    <Mail className="w-3.5 h-3.5" /> {selected.email}
                  </a>
                  <p className="inline-flex items-center gap-1 text-[11px] text-white/40 ml-3">
                    <Clock className="w-3 h-3" /> {formatDate(selected.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStatus(selected.id, 'read')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/15 text-xs text-white/80 hover:bg-white/10"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark Read
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatus(selected.id, 'replied')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-emerald-500/30 text-xs text-emerald-300 hover:bg-emerald-500/10"
                  >
                    <Reply className="w-3.5 h-3.5" /> Replied
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(selected.id)}
                    className="p-1.5 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              {selected.subject && (
                <div>
                  <span className="text-xs text-white/40">Subject</span>
                  <p className="text-sm font-medium text-white mt-0.5">{selected.subject}</p>
                </div>
              )}
              <div>
                <span className="text-xs text-white/40">Message</span>
                <p className="text-sm text-white/85 whitespace-pre-wrap leading-relaxed mt-1">
                  {selected.message}
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[240px] flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.01] text-sm text-white/40">
              Select a message to read and manage its status.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
