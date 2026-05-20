import { Camera } from "lucide-react";
import { useState } from "react";
import { updateProfile } from "../api/userApi.js";
import Avatar from "../components/ui/Avatar.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ProfilePage = () => {
  const { user, updateCurrentUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", bio: user?.bio || "" });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(user?.avatar?.url || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setAvatar(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!form.name.trim()) {
      setError("Name is required");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name.trim());
    formData.append("bio", form.bio.trim());
    if (avatar) formData.append("avatar", avatar);

    try {
      setLoading(true);
      const data = await updateProfile(formData);
      updateCurrentUser(data.user);
      setMessage("Profile updated");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-slate-100 p-4 dark:bg-slate-950">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow-soft dark:bg-slate-900"
      >
        <h1 className="text-xl font-bold">Profile</h1>
        <p className="mt-1 text-sm text-slate-500">Update your identity and profile picture.</p>
        <div className="mt-6 flex items-center gap-5">
          <Avatar user={{ ...user, avatar: { url: preview } }} size="lg" />
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">
            <Camera size={16} />
            Upload
            <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </label>
        </div>
        <div className="mt-6 space-y-4">
          <Input
            label="Name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Bio
            </span>
            <textarea
              value={form.bio}
              onChange={(event) => setForm({ ...form, bio: event.target.value })}
              maxLength={160}
              rows={4}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-sky-900"
            />
          </label>
          {error ? <p className="text-sm text-red-500">{error}</p> : null}
          {message ? <p className="text-sm text-emerald-600">{message}</p> : null}
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save profile"}
          </Button>
        </div>
      </form>
    </main>
  );
};

export default ProfilePage;
