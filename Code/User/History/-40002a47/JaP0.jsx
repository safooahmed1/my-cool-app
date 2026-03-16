import { Field, ErrorMessage } from "formik";

export function BaseInput({ label, name, readOnly, placeholder, className = "" }) {
  return (
    <div className={`flex flex-col gap-2 text-right ${className}`}>
      <label className="text-sm font-bold text-gray-700">{label}</label>

      <Field
        name={name}
        type="text"
        placeholder={placeholder}
        readOnly={readOnly}
        className={`h-10 px-3 rounded-md border text-sm
          ${readOnly ? "bg-gray-50 text-gray-400" : "bg-white text-gray-700"}
          border-gray-200 focus:outline-none`}
      />

      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-xs"
      />
    </div>
  );
}
