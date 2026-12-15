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

// Supabase products bucket-এর store/ ফোল্ডারের Logo path বের করবে।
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

    if (path.split("/").some((part) => part === "..")) {
      return null;
    }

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

  // সর্বশেষ Database-এ সংরক্ষিত Logo URL।
  const savedLogoUrlRef = useRef("");

  const [message, setMessage] = useState({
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

  // Upload Logo to Supabase Storage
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

  // Save Settings এবং সফল হলে পুরোনো Managed Logo Delete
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

      // Database Save সফল হয়েছে।
      setSettings(payload);

      // ভবিষ্যৎ Save-এর জন্য নতুন URL সংরক্ষণ।
      savedLogoUrlRef.current = payload.logo_url;

      // Logo পরিবর্তন হলে শুধু নিজের Store Logo ডিলিট করা হবে।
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
      <div className="flex min-h-[350px] items-center justify-center">
        <LoaderCircle className="animate-spin text-green-700" size={32} />
        <span className="ml-3 text-gray-600">সেটিংস লোড হচ্ছে...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Store Settings
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            আপনার অনলাইন স্টোরের সাধারণ তথ্য ও যোগাযোগের বিবরণ পরিচালনা করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={fetchSettings}
          disabled={saving || uploading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {message.text && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-xl p-4 text-sm ${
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

          <p>{message.text}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Information */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            General Information
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            স্টোরের নাম, স্লোগান এবং লোগোর তথ্য।
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {fields.slice(0, 2).map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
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
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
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

            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white p-2">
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

                <div className="flex-1">
                  <p className="mb-2 text-sm font-semibold text-gray-800">
                    আপনার স্টোরের Logo নির্বাচন করুন
                  </p>

                  <p className="mb-4 text-xs leading-6 text-gray-500">
                    PNG, JPG, JPEG অথবা WEBP। সর্বোচ্চ সাইজ ২ MB।
                  </p>

                  <label
                    htmlFor="logo_upload"
                    className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${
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

            <div className="mt-4">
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
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Contact Information
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            কাস্টমাররা যেসব মাধ্যমে আপনার সঙ্গে যোগাযোগ করবেন।
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {fields.slice(2, 6).map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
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
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Social Media & Currency */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Social Media & Currency
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            সোশ্যাল মিডিয়া লিংক এবং মুদ্রার প্রতীক নির্ধারণ করুন।
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {fields.slice(6).map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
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
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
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
    </div>
  );
};

export default AdminSettings;
