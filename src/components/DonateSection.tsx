import { Heart, Building2, Gift, PartyPopper, Lightbulb, CreditCard } from "lucide-react";
import { useState } from "react";

const ways = [
  { icon: Heart, title: "Direct Financial Contributions", desc: "Make one-time gifts or set up recurring monthly donations to support daily operations or specific needs." },
  { icon: Building2, title: "Corporate Sponsorships", desc: "Businesses can sponsor projects, match employee donations, or integrate giving into their CSR initiatives." },
  { icon: Gift, title: "In-Kind Donations", desc: "Fulfill specific needs from the foundation's wish list — educational supplies, uniforms, food packs, and more." },
  { icon: PartyPopper, title: "Fundraising & Events", desc: "Fundraise a charity drive event on behalf of Musa Zondo Legacy Foundation." },
  { icon: Lightbulb, title: "Skills-Based Support", desc: "Offer your expertise in digital training or skills mentoring to support youth skills development." },
];

const donationAmounts = [100, 200, 500, 1000];

const DonateSection = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(200);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");

  const finalAmount = selectedAmount ?? (customAmount ? Number(customAmount) : 0);

  const handlePayFast = () => {
    if (!finalAmount || finalAmount < 5) return;

    const params = new URLSearchParams({
      cmd: "_paynow",
      receiver: "10000100", // PayFast sandbox merchant ID — replace with real one
      item_name: "Musa Zondo Legacy Foundation Donation",
      item_description: `${frequency === "monthly" ? "Monthly" : "One-time"} donation`,
      amount: finalAmount.toFixed(2),
      return_url: window.location.origin + "/#donate",
      cancel_url: window.location.origin + "/#donate",
    });

    if (frequency === "monthly") {
      params.set("subscription_type", "1");
      params.set("recurring_amount", finalAmount.toFixed(2));
      params.set("frequency", "3"); // monthly
      params.set("cycles", "0"); // indefinite
    }

    window.open(`https://www.payfast.co.za/eng/process?${params.toString()}`, "_blank");
  };

  return (
    <section id="donate" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-14">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Support Us</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Ways to Give
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Changing a child's life forever is a team effort. Your support means a lot to every child. Give a child another chance to have an education.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ways.map((way) => (
            <div key={way.title} className="bg-card rounded-2xl p-6 border border-border hover:border-heart-red/30 transition-colors">
              <way.icon className="w-8 h-8 text-heart-red mb-4" />
              <h3 className="font-heading font-bold text-foreground mb-2">{way.title}</h3>
              <p className="text-sm text-muted-foreground">{way.desc}</p>
            </div>
          ))}
        </div>

        {/* PayFast Donation Card */}
        <div className="bg-card rounded-3xl p-8 md:p-12 border border-border shadow-lg mb-10">
          <div className="flex items-center justify-center gap-3 mb-8">
            <CreditCard className="w-8 h-8 text-heart-red" />
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
              Donate with PayFast
            </h3>
          </div>

          {/* Frequency toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-muted rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setFrequency("once")}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  frequency === "once"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                One Time
              </button>
              <button
                onClick={() => setFrequency("monthly")}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  frequency === "monthly"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Amount selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-xl mx-auto mb-4">
            {donationAmounts.map((amt) => (
              <button
                key={amt}
                onClick={() => { setSelectedAmount(amt); setCustomAmount(""); }}
                className={`py-4 rounded-xl text-lg font-bold transition-all ${
                  selectedAmount === amt
                    ? "bg-heart-red text-accent-foreground shadow-md scale-105"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                R{amt}
              </button>
            ))}
          </div>

          <div className="max-w-xl mx-auto mb-8">
            <input
              type="number"
              placeholder="Custom amount (ZAR)"
              value={customAmount}
              onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
              className="w-full py-4 px-6 rounded-xl bg-muted text-foreground text-center text-lg font-semibold placeholder:text-muted-foreground/60 border-2 border-transparent focus:border-heart-red focus:outline-none transition-colors"
              min={5}
            />
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              {frequency === "monthly" ? "Monthly" : "One-time"} donation: <strong className="text-foreground text-lg">R{finalAmount || 0}</strong>
            </p>
            <button
              onClick={handlePayFast}
              disabled={!finalAmount || finalAmount < 5}
              className="bg-heart-red text-accent-foreground px-10 py-4 rounded-xl text-lg font-bold hover:opacity-90 transition-opacity shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Donate R{finalAmount || 0} via PayFast
            </button>
            <p className="text-xs text-muted-foreground mt-3">
              Secure payment powered by PayFast. You'll be redirected to complete your donation.
            </p>
          </div>
        </div>

        {/* EFT Details */}
        <div className="bg-primary rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-6">
            Or Make an EFT
          </h3>
          <p className="text-primary-foreground/80 mb-8">
            Prefer to support us directly? Use our bank details below.
          </p>
          <div className="bg-primary-foreground/10 rounded-2xl p-6 md:p-8 max-w-md mx-auto text-left space-y-3">
            <p className="text-primary-foreground font-semibold text-lg">Musa Zondo Legacy Foundation</p>
            <div className="space-y-2 text-primary-foreground/80 text-sm">
              <p><span className="text-primary-foreground/50">Bank:</span> FNB Bank</p>
              <p><span className="text-primary-foreground/50">Account Number:</span> <span className="font-mono font-bold text-primary-foreground">63202665238</span></p>
              <p><span className="text-primary-foreground/50">Branch Code:</span> 250655</p>
              <p><span className="text-primary-foreground/50">Reference:</span> Your Name</p>
            </div>
          </div>

          <div className="mt-8">
            <h4 className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-3">Why Give?</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-primary-foreground/80">
              <p>Enable vulnerable children to access quality education in South Africa</p>
              <p>Help children attend school with dignity, removing shame and embarrassment</p>
              <p>Provide pastoral care and spiritual healing to emotionally wounded children</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
