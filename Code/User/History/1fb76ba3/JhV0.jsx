export default function SocialItem({ label, value, variant }) {
  if (variant === "card") {
    return (
      <div className="bg-[#f4fbf7] rounded-sm p-4 text-center flex flex-col items-center justify-center">
        <p className="text-[#34a853] text-sm mb-1">{label}</p>
        <p className="font-bold text-[#1e293b] text-base">{value}</p>
      </div>
    );
  }

  if (variant === "danger") {
    return (
      <div className="bg-[#f9eaea] p-4 text-center mt-4">
        <p className="text-[#c53929] text-sm mb-1 font-medium">{label}</p>
        <p className="text-[#1e293b] font-bold text-base">{value}</p>
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center py-4 border-b border-[#f1f5f9] last:border-0">
      <p className="font-bold text-[#1e293b] text-right">{value}</p>
      <p className="text-[#94a3b8] text-sm text-left">{label}</p>
    </div>
  );
}
