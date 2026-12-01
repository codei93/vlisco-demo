"use client";

import { useState, type FormEvent } from "react";
import { LocalizedLink as Link } from "./localized-link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  LayoutGrid,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  Trash2,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCheckout } from "./checkout-store";
import { useStore } from "./store";
import { countries, emptyAddress, type AddressInput, type SavedAddress } from "@/lib/checkout";
import { localizedHref, stripLocale } from "@/lib/i18n";

const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/account", label: "Overview", icon: LayoutGrid },
  { href: "/account/profile", label: "Profile", icon: UserRound },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/orders", label: "Orders", icon: Package },
];

function initials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

function AccountNav() {
  const pathname = stripLocale(usePathname());
  const router = useRouter();
  const { signedIn, profile, signOut } = useCheckout();
  const { localeCode } = useStore();

  const isActive = (href: string) =>
    href === "/account" ? pathname === "/account" : pathname.startsWith(href);

  return (
    <nav className="account-nav" aria-label="Account navigation">
      {signedIn && (
        <div className="account-nav-profile">
          <span className="account-avatar" aria-hidden="true">
            {initials(profile.firstName, profile.lastName)}
          </span>
          <div className="account-nav-profile-copy">
            <strong>
              {profile.firstName} {profile.lastName}
            </strong>
            <span>{profile.email}</span>
          </div>
        </div>
      )}

      <div className="account-nav-links">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
          >
            <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </div>

      <div className="account-nav-footer">
        {signedIn ? (
          <button
            type="button"
            className="account-nav-signout"
            onClick={() => {
              signOut();
              router.push(localizedHref(localeCode, "/login"));
            }}
          >
            <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Leave demo account</span>
          </button>
        ) : (
          <Button variant="editorial" asChild className="w-full">
            <Link href="/login">
              Log in <ArrowRight size={14} />
            </Link>
          </Button>
        )}
      </div>
    </nav>
  );
}

const addressFieldLabels: { key: keyof AddressInput; label: string; required?: boolean }[] = [
  { key: "label", label: "Label (e.g. Home, Work)", required: true },
  { key: "address", label: "Address line 1", required: true },
  { key: "address2", label: "Address line 2 (optional)" },
  { key: "city", label: "City", required: true },
  { key: "region", label: "State / region", required: true },
  { key: "postal", label: "Postal code" },
  { key: "country", label: "Country", required: true },
  { key: "company", label: "Company (optional)" },
  { key: "instructions", label: "Delivery instructions (optional)" },
];

function AddressesPanel() {
  const { addresses, addAddress, updateAddress, removeAddress, setDefaultAddress } = useCheckout();
  const [form, setForm] = useState<AddressInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  function startAdd() {
    setEditingId(null);
    setForm({ ...emptyAddress });
    setStatus("");
  }

  function startEdit(addr: SavedAddress) {
    setEditingId(addr.id);
    setForm({
      label: addr.label,
      company: addr.company,
      address: addr.address,
      address2: addr.address2,
      city: addr.city,
      region: addr.region,
      postal: addr.postal,
      country: addr.country,
      instructions: addr.instructions,
    });
    setStatus("");
  }

  function cancel() {
    setForm(null);
    setEditingId(null);
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form) return;
    const makeDefault =
      (e.currentTarget.elements.namedItem("makeDefault") as HTMLInputElement | null)?.checked ?? false;
    if (editingId) {
      updateAddress(editingId, form);
      if (makeDefault) setDefaultAddress(editingId);
      setStatus("Address updated for this demo session.");
    } else {
      addAddress(form, makeDefault);
      setStatus("Address added for this demo session.");
    }
    cancel();
  }

  return (
    <div>
      <div className="address-section-head">
        <h2 className="account-subheading">Saved addresses</h2>
        {!form && (
          <Button variant="editorial" onClick={startAdd}>
            <Plus size={14} /> Add new address
          </Button>
        )}
      </div>

      {form ? (
        <form onSubmit={submit}>
          <h2 className="text-2xl mb-5">{editingId ? "Edit address" : "New address"}</h2>
          <div className="form-grid">
            {addressFieldLabels.map(({ key, label, required }) => (
              <label className="field" key={key}>
                {label}
                {key === "country" ? (
                  <select
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                  >
                    {countries.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    required={required}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                )}
              </label>
            ))}
          </div>
          <label className="check-label">
            <input type="checkbox" name="makeDefault" defaultChecked={Boolean(editingId) && addresses.find((a) => a.id === editingId)?.isDefault} />
            Make this my default address
          </label>
          <div className="address-form-actions">
            <Button type="submit" variant="editorial">
              {editingId ? "Save address" : "Add address"} <ArrowRight size={14} />
            </Button>
            <Button type="button" variant="text" onClick={cancel}>
              Cancel
            </Button>
          </div>
        </form>
      ) : addresses.length ? (
        <div className="address-list">
          {addresses.map((addr) => (
            <div className="address-card" key={addr.id}>
              <div className="address-card-head">
                <strong>{addr.label || "Address"}</strong>
                {addr.isDefault && <span className="address-badge">Default</span>}
              </div>
              <p>
                {addr.company && (
                  <>
                    {addr.company}
                    <br />
                  </>
                )}
                {addr.address}
                {addr.address2 && `, ${addr.address2}`}
                <br />
                {addr.city}, {addr.region} {addr.postal}
                <br />
                {addr.country}
                {addr.instructions && (
                  <>
                    <br />
                    {addr.instructions}
                  </>
                )}
              </p>
              <div className="address-card-actions">
                {!addr.isDefault && (
                  <Button variant="text" onClick={() => setDefaultAddress(addr.id)}>
                    Make default
                  </Button>
                )}
                <Button variant="text" onClick={() => startEdit(addr)}>
                  <Pencil size={13} /> Edit
                </Button>
                <Button variant="text" onClick={() => removeAddress(addr.id)}>
                  <Trash2 size={13} /> Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-commerce">
          <MapPin size={32} strokeWidth={1} />
          <h2>No saved addresses yet.</h2>
          <p>Add an address and set it as your default for faster checkout.</p>
          <Button variant="editorial" onClick={startAdd}>
            <Plus size={14} /> Add your first address
          </Button>
        </div>
      )}

      {status && (
        <p role="status" className="text-xs mt-5">
          {status}
        </p>
      )}
    </div>
  );
}

export function AccountPage({
  view = "overview",
}: {
  view?: "overview" | "profile" | "addresses" | "orders";
}) {
  const { signedIn, profile, setProfile, orders } = useCheckout();
  const { money } = useStore();
  const [message, setMessage] = useState("");

  function save(e: FormEvent) {
    e.preventDefault();
    setMessage("Demo changes saved for this browser session.");
  }

  return (
    <div className="commerce-page">
      <div className="commerce-heading">
        <p className="eyebrow">Your Vlisco world</p>
        <h1>
          {view === "overview"
            ? signedIn
              ? `Hello, ${profile.firstName}.`
              : "Your account."
            : view === "profile"
              ? "Your profile."
              : view === "addresses"
                ? "Address book."
                : "Your orders."}
        </h1>
        <p>Demo account · No real customer account or purchase.</p>
      </div>
      <div className="account-layout">
        <AccountNav />
        <section className="account-content">
          {!signedIn && view !== "orders" ? (
            <div className="empty-commerce">
              <UserRound size={32} />
              <h2>Your stories, in one place.</h2>
              <p>Enter the sample account to preview your profile and address book.</p>
              <Button variant="editorial" asChild>
                <Link href="/login">
                  Explore demo account <ArrowRight size={14} />
                </Link>
              </Button>
            </div>
          ) : (
            <>
              {view === "overview" && (
                <>
                  <div className="account-band">
                    <h2>Your details</h2>
                    <p>
                      {profile.firstName} {profile.lastName}
                      <br />
                      {profile.email}
                    </p>
                    <Link href="/account/profile" className="editorial-link">
                      Edit profile <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div className="account-band">
                    <h2>Your orders</h2>
                    <p>
                      {orders.length
                        ? `${orders.length} demo order${orders.length > 1 ? "s" : ""}`
                        : "Your next story is yet to be written."}
                    </p>
                    <Link href="/account/orders" className="editorial-link">
                      View order history <ArrowRight size={14} />
                    </Link>
                  </div>
                </>
              )}

              {view === "profile" && (
                <form onSubmit={save}>
                  <div className="form-grid">
                    {(["firstName", "lastName", "username", "email", "phone"] as const).map((key) => (
                      <label className="field" key={key}>
                        {
                          {
                            firstName: "First name",
                            lastName: "Last name",
                            username: "Username",
                            email: "Email",
                            phone: "Phone",
                          }[key]
                        }
                        <input
                          required
                          type={key === "email" ? "email" : "text"}
                          value={profile[key]}
                          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                        />
                      </label>
                    ))}
                  </div>
                  <Button type="submit" variant="editorial">
                    Save demo profile <ArrowRight size={14} />
                  </Button>
                </form>
              )}

              {view === "addresses" && <AddressesPanel />}

              {view === "orders" &&
                (orders.length ? (
                  <div>
                    {orders.map((order) => (
                      <div className="account-order" key={order.id}>
                        <div>
                          <h2>{order.id}</h2>
                          <p>{new Date(order.date).toLocaleDateString()} · Demo confirmed</p>
                        </div>
                        <span>{money(order.totals.total)}</span>
                        <Link href={`/account/orders/${order.id}`} className="editorial-link">
                          View details <ArrowRight size={14} />
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-commerce">
                    <Package size={36} strokeWidth={1} />
                    <h2>No orders yet.</h2>
                    <p>Your completed demo orders will appear here.</p>
                    <Button variant="editorial" asChild>
                      <Link href="/products">
                        Continue shopping <ArrowRight size={14} />
                      </Link>
                    </Button>
                  </div>
                ))}
            </>
          )}
          {message && (
            <p role="status" className="text-xs mt-5">
              {message}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
