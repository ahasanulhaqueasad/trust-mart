import { useCallback, useEffect, useRef, useState } from "react";
import {
  Save,
  RefreshCw,
  Store,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  LoaderCircle,
  CheckCircle,
  AlertCircle,
  Globe,
  Image,
  Upload,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const INITIAL_SETTINGS = {
  id: true,
  store_name: "Trust Mart",
  tagline: "",
  support_phone: "",
  whatsapp_number: "",
  support_email: "",
  address: "",
  logo_url: "",
  currency_symbol: "৳",
  facebook_url: "",
  instagram_url: "",
};

const getManagedLogoPath = (logoUrl) => {
  if (!logoUrl || typeof logoUrl !== "string") return null;

  try {
    const url = new URL(logoUrl);
    const marker = "/storage/v1/object/public/products/";
    const markerIndex = url.pathname.indexOf(marker);

    if (markerIndex === -1) return null;

    const encodedPath = url.pathname.slice(markerIndex + marker.length);
    const path = decodeURIComponent(encodedPath);

    if (!path.startsWith("store/")) return null;
    if (path.split("/").some((part) => part === "..")) return null;

    return path;
  } catch {
    return null;
  }
};

const AdminSettings = () => {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const savedLogoUrlRef = useRef("");

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  // Password states
  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    newPassword: false,
    confirm: false,
  });

  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      const { data, error } = await supabase
        .from("store_settings")
        .select("*")
        .eq("id", true)
        .maybeSingle();

      if (!isMounted) return;

      if (error) {
        setMessage({
          type: "error",
          text: `সেটিংস লোড করা যায়নি: ${error.message}`,
        });
      } else if (data) {
        const loadedSettings = {
          ...INITIAL_SETTINGS,
          ...data,
        };

        setSettings(loadedSettings);
        savedLogoUrlRef.current = loadedSettings.logo_url || "";
      } else {
        savedLogoUrlRef.current = "";
      }

      setLoading(false);
    };

    loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    setMessage({ type: "", text: "" });

    const { data, error } = await supabase
      .from("store_settings")
      .select("*")
      .eq("id", true)
      .maybeSingle();

    if (error) {
      setMessage({
        type: "error",
        text: `সেটিংস লোড করা যায়নি: ${error.message}`,
      });
    } else if (data) {
      const loadedSettings = {
        ...INITIAL_SETTINGS,
        ...data,
      };

      setSettings(loadedSettings);
      savedLogoUrlRef.current = loadedSettings.logo_url || "";
    } else {
      setSettings(INITIAL_SETTINGS);
      savedLogoUrlRef.current = "";
    }

    setLoading(false);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordInput = (event) => {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPasswordMessage({ type: "", text: "" });
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  // Change authenticated user's password
  const handlePasswordChange = async (event) => {
    event.preventDefault();

    const { current, newPassword, confirm } = passwords;

    setPasswordMessage({ type: "", text: "" });

    if (!current || !newPassword || !confirm) {
      setPasswordMessage({
        type: "error",
        text: "সবগুলো Password ঘর পূরণ করুন।",
      });
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage({
        type: "error",
        text: "নতুন Password কমপক্ষে ৮ অক্ষরের হতে হবে।",
      });
      return;
    }

    if (newPassword !== confirm) {
      setPasswordMessage({
        type: "error",
        text: "নতুন Password এবং Confirm Password মিলছে না।",
      });
      return;
    }

    if (current === newPassword) {
      setPasswordMessage({
        type: "error",
        text: "নতুন Password আগের Password থেকে আলাদা হতে হবে।",
      });
      return;
    }

    setChangingPassword(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user?.email) {
        throw new Error("আপনার Login Email পাওয়া যায়নি। আবার Login করুন।");
      }

      // Verify current password before updating
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: current,
      });

      if (verifyError) {
        throw new Error("বর্তমান Password সঠিক নয়।");
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) throw updateError;

      setPasswords({
        current: "",
        newPassword: "",
        confirm: "",
      });

      setPasswordMessage({
        type: "success",
        text: "আপনার Admin Password সফলভাবে পরিবর্তন হয়েছে। নতুন Password দিয়ে পরবর্তীতে Login করুন।",
      });
    } catch (error) {
      setPasswordMessage({
        type: "error",
        text: error.message || "Password পরিবর্তন করা যায়নি।",
      });
    } finally {
      setChangingPassword(false);
    }
  };

  // Upload Logo
  const handleLogoUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setMessage({
        type: "error",
        text: "শুধু PNG, JPG, JPEG অথবা WEBP ছবি আপলোড করুন।",
      });

      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage({
        type: "error",
        text: "Logo ছবির সাইজ সর্বোচ্চ ২ MB হতে পারবে।",
      });

      event.target.value = "";
      return;
    }

    setUploading(true);
    setMessage({ type: "", text: "" });

    try {
      const extension = file.name.split(".").pop()?.toLowerCase() || "png";
      const filePath = `store/logo-${Date.now()}.${extension}`;

      const { data, error } = await supabase.storage
        .from("products")
        .upload(filePath, file, {
          cacheControl: "3600",
          contentType: file.type,
          upsert: false,
        });

      if (error) throw error;

      const { data: publicData } = supabase.storage
        .from("products")
        .getPublicUrl(data.path);

      const publicUrl = publicData?.publicUrl;

      if (!publicUrl) {
        throw new Error("Logo-এর Public URL পাওয়া যায়নি।");
      }

      setSettings((previous) => ({
        ...previous,
        logo_url: publicUrl,
      }));

      setMessage({
        type: "success",
        text: "Logo সফলভাবে আপলোড হয়েছে। এবার Save Settings চাপুন।",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: `Logo আপলোড করা যায়নি: ${error.message}`,
      });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  // Save Settings
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!settings.store_name.trim()) {
      setMessage({
        type: "error",
        text: "স্টোরের নাম লিখুন।",
      });
      return;
    }

    setSaving(true);
    setMessage({ type: "", text: "" });

    const previousLogoUrl = savedLogoUrlRef.current;

    const payload = {
      ...settings,
      id: true,
      store_name: settings.store_name.trim(),
      tagline: settings.tagline.trim(),
      support_phone: settings.support_phone.trim(),
      whatsapp_number: settings.whatsapp_number.trim(),
      support_email: settings.support_email.trim(),
      address: settings.address.trim(),
      logo_url: settings.logo_url.trim(),
      currency_symbol: settings.currency_symbol.trim() || "৳",
      facebook_url: settings.facebook_url.trim(),
      instagram_url: settings.instagram_url.trim(),
      updated_at: new Date().toISOString(),
    };

    try {
      const { error } = await supabase
        .from("store_settings")
        .upsert(payload, { onConflict: "id" });

      if (error) throw error;

      setSettings(payload);
      savedLogoUrlRef.current = payload.logo_url;

      if (previousLogoUrl !== payload.logo_url) {
        const oldLogoPath = getManagedLogoPath(previousLogoUrl);

        if (oldLogoPath) {
          const { error: deleteError } = await supabase.storage
            .from("products")
            .remove([oldLogoPath]);

          if (deleteError) {
            setMessage({
              type: "error",
              text:
                "সেটিংস সফলভাবে সংরক্ষণ হয়েছে, কিন্তু পুরোনো Logo Storage থেকে মুছে ফেলা যায়নি: " +
                deleteError.message,
            });

            setSaving(false);
            return;
          }
        }
      }

      setMessage({
        type: "success",
        text: "স্টোর সেটিংস সফলভাবে সংরক্ষণ হয়েছে।",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: `সেটিংস সংরক্ষণ করা যায়নি: ${error.message}`,
      });
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    {
      name: "store_name",
      label: "স্টোরের নাম",
      placeholder: "Trust Mart",
      icon: Store,
      required: true,
    },
    {
      name: "tagline",
      label: "স্টোরের স্লোগান",
      placeholder: "আপনার বিশ্বস্ত অনলাইন শপ",
      icon: Store,
    },
    {
      name: "support_phone",
      label: "যোগাযোগের ফোন নম্বর",
      placeholder: "01XXXXXXXXX",
      icon: Phone,
    },
    {
      name: "whatsapp_number",
      label: "WhatsApp নম্বর",
      placeholder: "8801XXXXXXXXX",
      icon: MessageCircle,
    },
    {
      name: "support_email",
      label: "সাপোর্ট ইমেইল",
      placeholder: "support@example.com",
      icon: Mail,
      type: "email",
    },
    {
      name: "address",
      label: "স্টোরের ঠিকানা",
      placeholder: "আপনার স্টোরের ঠিকানা",
      icon: MapPin,
    },
    {
      name: "currency_symbol",
      label: "কারেন্সি সিম্বল",
      placeholder: "৳",
      icon: Store,
    },
    {
      name: "facebook_url",
      label: "Facebook Page URL",
      placeholder: "https://facebook.com/yourpage",
      icon: Globe,
    },
    {
      name: "instagram_url",
      label: "Instagram URL",
      placeholder: "https://instagram.com/yourpage",
      icon: Globe,
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center px-4">
        <LoaderCircle className="animate-spin text-green-700" size={32} />
        <span className="ml-3 text-sm text-gray-600">সেটিংস লোড হচ্ছে...</span>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-5 sm:space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Store Settings
          </h1>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            আপনার অনলাইন স্টোরের সাধারণ তথ্য ও যোগাযোগের বিবরণ পরিচালনা করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={fetchSettings}
          disabled={saving || uploading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 sm:w-auto sm:shrink-0"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {message.text && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-xl p-3 text-sm sm:p-4 ${
            message.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle size={19} className="shrink-0" />
          ) : (
            <AlertCircle size={19} className="shrink-0" />
          )}
          <p className="min-w-0 break-words">{message.text}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
        {/* General Information */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-7">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            General Information
          </h2>
          <p className="mb-5 text-sm text-gray-500 sm:mb-6">
            স্টোরের নাম, স্লোগান এবং লোগোর তথ্য।
          </p>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {fields.slice(0, 2).map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name} className="min-w-0">
                  <label
                    htmlFor={field.name}
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    {field.label}
                    {field.required && (
                      <span className="ml-1 text-red-500">*</span>
                    )}
                  </label>

                  <div className="relative">
                    <Icon
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type || "text"}
                      value={settings[field.name] || ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Logo Upload */}
          <div className="mt-6">
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Store Logo Upload
            </label>

            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center self-center overflow-hidden rounded-xl border border-gray-200 bg-white p-2 sm:self-auto">
                  {settings.logo_url ? (
                    <img
                      src={settings.logo_url}
                      alt="Store logo preview"
                      className="h-full w-full object-contain"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <Image size={38} className="text-gray-300" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-sm font-semibold text-gray-800">
                    আপনার স্টোরের Logo নির্বাচন করুন
                  </p>
                  <p className="mb-4 text-xs leading-6 text-gray-500">
                    PNG, JPG, JPEG অথবা WEBP। সর্বোচ্চ সাইজ ২ MB।
                  </p>

                  <label
                    htmlFor="logo_upload"
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition sm:w-auto sm:px-5 ${
                      uploading
                        ? "cursor-not-allowed bg-gray-400"
                        : "bg-green-700 hover:bg-green-800"
                    }`}
                  >
                    {uploading ? (
                      <>
                        <LoaderCircle size={18} className="animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload size={18} />
                        Choose & Upload Logo
                      </>
                    )}
                  </label>

                  <input
                    id="logo_upload"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleLogoUpload}
                    disabled={uploading || saving}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 min-w-0">
              <label
                htmlFor="logo_url"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                অথবা Logo URL লিখুন
              </label>
              <input
                id="logo_url"
                name="logo_url"
                type="url"
                value={settings.logo_url || ""}
                onChange={handleChange}
                placeholder="https://example.com/logo.png"
                className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-7">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Contact Information
          </h2>
          <p className="mb-5 text-sm text-gray-500 sm:mb-6">
            কাস্টমাররা যেসব মাধ্যমে আপনার সঙ্গে যোগাযোগ করবেন।
          </p>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {fields.slice(2, 6).map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name} className="min-w-0">
                  <label
                    htmlFor={field.name}
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    {field.label}
                  </label>
                  <div className="relative">
                    <Icon
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type || "text"}
                      value={settings[field.name] || ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Social Media & Currency */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-7">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Social Media & Currency
          </h2>
          <p className="mb-5 text-sm text-gray-500 sm:mb-6">
            সোশ্যাল মিডিয়া লিংক এবং মুদ্রার প্রতীক নির্ধারণ করুন।
          </p>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {fields.slice(6).map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name} className="min-w-0">
                  <label
                    htmlFor={field.name}
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    {field.label}
                  </label>
                  <div className="relative">
                    <Icon
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id={field.name}
                      name={field.name}
                      type="text"
                      value={settings[field.name] || ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {saving ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={19} />
                Save Settings
              </>
            )}
          </button>
        </div>
      </form>

      {/* Admin Password Change */}
      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-7">
        <div className="mb-6 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700 sm:h-12 sm:w-12">
            <KeyRound size={23} />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-gray-900">
              Change Admin Password
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              আপনার Admin Login Password পরিবর্তন করুন।
            </p>
          </div>
        </div>

        {passwordMessage.text && (
          <div
            role="alert"
            className={`mb-5 flex items-start gap-3 rounded-xl p-3 text-sm sm:p-4 ${
              passwordMessage.type === "success"
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-700"
            }`}
          >
            {passwordMessage.type === "success" ? (
              <CheckCircle size={19} className="shrink-0" />
            ) : (
              <AlertCircle size={19} className="shrink-0" />
            )}
            <p className="min-w-0 break-words">{passwordMessage.text}</p>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-5">
          {[
            {
              name: "current",
              label: "বর্তমান Password",
              placeholder: "বর্তমান Password লিখুন",
            },
            {
              name: "newPassword",
              label: "নতুন Password",
              placeholder: "কমপক্ষে ৮ অক্ষর",
            },
            {
              name: "confirm",
              label: "Confirm New Password",
              placeholder: "নতুন Password আবার লিখুন",
            },
          ].map((field) => (
            <div key={field.name} className="min-w-0">
              <label
                htmlFor={`password-${field.name}`}
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                {field.label}
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id={`password-${field.name}`}
                  name={field.name}
                  type={showPasswords[field.name] ? "text" : "password"}
                  value={passwords[field.name]}
                  onChange={handlePasswordInput}
                  placeholder={field.placeholder}
                  autoComplete={
                    field.name === "current"
                      ? "current-password"
                      : "new-password"
                  }
                  required
                  minLength={field.name === "current" ? undefined : 8}
                  className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-10 pr-12 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

                <button
                  type="button"
                  onClick={() => togglePasswordVisibility(field.name)}
                  aria-label={
                    showPasswords[field.name]
                      ? "Hide password"
                      : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPasswords[field.name] ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          ))}

          <div className="rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-800 sm:p-4">
            নিরাপত্তার জন্য বর্তমান Password যাচাই করার পর নতুন Password সেট করা
            হবে। অন্তত ৮ অক্ষরের শক্তিশালী Password ব্যবহার করুন।
          </div>

          <button
            type="submit"
            disabled={changingPassword}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {changingPassword ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                Updating Password...
              </>
            ) : (
              <>
                <Lock size={18} />
                Update Password
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
};

export default AdminSettings;
