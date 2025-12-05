// File: src/components/UI/FormInput.js
'use client'

export default function FormInput({
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  className = '',
  inputClassName = '',
  disabled = false,
  placeholder = '',
}) {
  return (
    <div className={className}>
      <label className="block font-semibold mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full mt-1 p-3 rounded-lg bg-gray-100 ${inputClassName}`}
      />
    </div>
  )
}

