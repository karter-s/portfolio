export default function Freelance() {
  const services = [
    {
      title: "Home Wi-Fi Dead Zones",
      detail: "Find the dead spots and fix them, so Wi-Fi works in every room.",
    },
    {
      title: "Mesh Setup",
      detail: "Two or three node mesh Wi-Fi, placed right and tested in every room.",
    },
    {
      title: "Router Setup",
      detail: "New router set up right, secure passwords, and a network that stays up.",
    },
    {
      title: "Home Network",
      detail: "A home network that is organized, labeled, and easy to live with.",
    },
    {
      title: "Smart Home",
      detail: "Smart devices set up on their own network, kept separate from your main devices.",
    },
    {
      title: "Home Lab",
      detail: "OPNsense and VLANs, Proxmox on a GMKtec K16, built the same way I run my own lab.",
    },
  ];

  const prices = [
    { label: "First hour", price: "$149" },
    { label: "After the first hour", price: "$75/hr" },
    { label: "Router setup", price: "$199" },
    { label: "Two-node mesh", price: "$249" },
  ];

  return (
    <section id="freelance" className="py-16 sm:py-20 border-b border-[#123f3e]/15">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <span className="text-xs font-mono font-semibold tracking-wider text-[#8a6d2b] uppercase">
            HOME NETWORK &amp; IT FREELANCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#123f3e]">
            Home Wi-Fi, Fixed Right
          </h2>
          <p className="text-xs sm:text-sm text-[#4a6b69] max-w-2xl">
            Karter Steinle, veteran and IT Service Desk Specialist II at the
            U.S. Air Force Academy. Security+ certified, Network+ in progress.
            Evenings and Saturdays, Colorado Springs, local only.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-[#123f3e]/20 bg-white/70 p-6 space-y-2"
            >
              <h3 className="text-base font-semibold text-[#123f3e]">
                {service.title}
              </h3>
              <p className="text-sm text-[#4a6b69]">{service.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#b9903f]/40 bg-[#123f3e] p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-semibold text-[#f8f4e9]">Pricing</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {prices.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-2xl font-bold text-[#f8f4e9]">
                  {item.price}
                </p>
                <p className="text-xs text-[#f8f4e9]/70">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#f8f4e9]/70">
            Labor only. You buy the hardware, so the warranty stays in your
            name.
          </p>
          <a
            href="mailto:karter.kws@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#b9903f] px-4 py-2 text-xs sm:text-sm font-semibold text-[#123f3e] hover:bg-[#a07f33] transition-colors"
          >
            <span>Email to book</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
