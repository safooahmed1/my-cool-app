import { useField } from "formik";
import BtnToggle from "./BtnToggle";


export default function ToggleField({
  name,
  label,
  activeText,
  inactiveText,
  activeValue,
  inactiveValue,
}) {
  const resolvedActiveValue = activeValue ?? activeText;
  const resolvedInactiveValue = inactiveValue ?? inactiveText;
  const [field, , helpers] = useField(name);
  const selectedValue = field.value ?? resolvedActiveValue;

  return (
    <div className="bg-[#F8FAFC] p-4 rounded-lg">
      <p className="text-sm font-bold text-gray-700 text-right mb-2">{label}</p>
      <div className="grid grid-cols-2 gap-3">
        <BtnToggle
          className={
            selectedValue === resolvedActiveValue
              ? "btn-outline-green w-full h-11 text-base"
              : "btn-ghoast w-full h-11 border border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] text-base"
          }
          text={activeText}
          onClick={() => helpers.setValue(resolvedActiveValue)}
        />
        <BtnToggle
          className={
            selectedValue === resolvedInactiveValue
              ? "btn-outline-green w-full h-11 text-base"
              : "btn-ghoast w-full h-11 border border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] text-base"
          }
          text={inactiveText}
          onClick={() => helpers.setValue(resolvedInactiveValue)}
        />
      </div>
    </div>
  );
}
