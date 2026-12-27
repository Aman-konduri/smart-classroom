import { useState } from "react";
import { Pin, PinOff, Pencil, Trash2, Plus } from "lucide-react";
import { useClassroom } from "../context/ClassroomContext";
import { validateNotice } from "../utils/validators";
import { dateLabel, dateKey } from "../utils/formatters";
import { removeNotice, upsert } from "../services/noticeService";
import Modal from "../components/ui/Modal";
import EmptyState from "../components/ui/EmptyState";
const tones = { Normal: "cyan", Important: "warn", Urgent: "bad" };
export default function Notices() {
  const { current, save } = useClassroom();
  const { notices } = current;
  const [edit, set] = useState(null),
    [deleting, confirm] = useState(null),
    [errors, report] = useState({});
  const close = () => {
    set(null);
    confirm(null);
    report({});
  };
  const change = (e) => set({ ...edit, [e.target.name]: e.target.value });
  function submit(e) {
    e.preventDefault();
    const errors = validateNotice(edit);
    report(errors);
    if (Object.keys(errors).length) return;
    if (
      save(
        {
          notices: upsert(notices, {
            ...edit,
            title: edit.title.trim(),
            message: edit.message.trim(),
          }),
        },
        edit.id ? "Notice updated" : "Notice created",
      )
    )
      close();
  }
  return (
    <>
      <div className="page-title">
        <h1>Notices</h1>
        <button
          className="primary"
          onClick={() =>
            set({
              title: "",
              message: "",
              priority: "Normal",
              pinned: false,
              date: dateKey(),
            })
          }
        >
          <Plus />
          Create notice
        </button>
      </div>
      {!notices.length ? (
        <div className="glass">
          <EmptyState title="No notices yet">
            Create a notice to share an update with {current.name}.
          </EmptyState>
        </div>
      ) : (
        <div className="notices">
          {[...notices]
            .sort(
              (a, b) =>
                Number(b.pinned) - Number(a.pinned) ||
                b.date.localeCompare(a.date),
            )
            .map((n) => (
              <article key={n.id} className="glass panel notice">
                <div className="row">
                  <span className={"pill " + tones[n.priority]}>
                    {n.priority}
                  </span>
                  <button
                    className="icon-btn"
                    aria-label={(n.pinned ? "Unpin " : "Pin ") + n.title}
                    aria-pressed={n.pinned}
                    onClick={() =>
                      save(
                        {
                          notices: upsert(notices, { ...n, pinned: !n.pinned }),
                        },
                        n.pinned ? "Notice unpinned" : "Notice pinned",
                      )
                    }
                  >
                    {n.pinned ? <PinOff className="cyan" /> : <Pin />}
                  </button>
                </div>
                <h2>{n.title}</h2>
                <p>{n.message}</p>
                <footer className="row">
                  <time className="hud">{dateLabel(n.date)}</time>
                  {n.pinned && <span className="hud cyan">Pinned</span>}
                  <div className="flex">
                    <button
                      className="icon-btn"
                      aria-label={"Edit " + n.title}
                      onClick={() => set(n)}
                    >
                      <Pencil />
                    </button>
                    <button
                      className="icon-btn"
                      aria-label={"Delete " + n.title}
                      onClick={() => confirm(n)}
                    >
                      <Trash2 />
                    </button>
                  </div>
                </footer>
              </article>
            ))}
        </div>
      )}
      {edit && (
        <Modal
          title={edit.id ? "Edit notice" : "Create notice"}
          onClose={close}
        >
          <form className="form-grid" onSubmit={submit} noValidate>
            <label className="full">
              Title
              <input
                name="title"
                value={edit.title}
                maxLength={95}
                required
                onChange={change}
              />
              <span role="alert">{errors.title}</span>
            </label>
            <label className="full">
              Message
              <textarea
                name="message"
                value={edit.message}
                rows={5}
                required
                maxLength={2000}
                onChange={change}
              />
              <span role="alert">{errors.message}</span>
            </label>
            <label>
              Priority
              <select name="priority" value={edit.priority} onChange={change}>
                {Object.keys(tones).map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label>
              Date
              <input
                name="date"
                type="date"
                value={edit.date}
                onChange={change}
                required
              />
              <span role="alert">{errors.date}</span>
            </label>
            <div className="actions full">
              <button type="button" className="secondary" onClick={close}>
                Cancel
              </button>
              <button className="primary">Save notice</button>
            </div>
          </form>
        </Modal>
      )}
      {deleting && (
        <Modal title="Delete notice?" onClose={close}>
          <p className="muted">
            “{deleting.title}” will be removed from {current.name}.
          </p>
          <div className="actions mt-6">
            <button className="secondary" onClick={close}>
              Cancel
            </button>
            <button
              className="primary danger"
              onClick={() => {
                if (
                  save(
                    { notices: removeNotice(notices, deleting.id) },
                    "Notice deleted",
                  )
                )
                  close();
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
