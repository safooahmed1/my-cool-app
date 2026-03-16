import { Children, isValidElement } from "react";
import { Field, ErrorMessage } from "formik";

export function SelectInput({ label, name, placeholder, children }) {
  const normalizedChildren = Children.toArray(children).flatMap((child) => {
    if (isValidElement(child) && child.type === "div") {
      return Children.toArray(child.props.children);
    }
    return child;
  });

  return (
    <div className="flex flex-col gap-2 text-right">
      <label className="text-sm font-bold text-gray-700">{label}</label>

      <Field name={name}>
        {({ field, form }) => (
          <select
            {...field}
            className="h-10 px-3 rounded-md border border-gray-200
            text-sm text-gray-600 bg-white focus:outline-none"
            onChange={(e) => {
              const selectedText =
                e.target.options[e.target.selectedIndex]?.text || "";
              const value =
                e.target.value || (selectedText === placeholder ? "" : selectedText);
              form.setFieldValue(name, value);
            }}
          >
            <option value="">{placeholder}</option>
            {normalizedChildren}
          </select>
        )}
      </Field>

      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-xs"
      />
    </div>
  );
}
