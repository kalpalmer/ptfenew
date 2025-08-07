import { useState } from "react";
import { Controller } from "react-hook-form";
import NumberFormat from "react-number-format";
import Select from "react-select";
import { Buttons } from "../buttons";

export function TextArea({ label, placeholder, errMessage, register, must }) {
  return (
    <div className="grid text-blac">
      <label className="text-sm font-normal capitalize">
        {label}
        {must && <span className="text-lg text-[#A21D21]">* </span>}
      </label>
      <textarea
        className={`border bg-graysy-4 rounded-md p-2 text-blacksy-2 outline-none focus:ring transition ${
          errMessage
            ? "border-red-500 ring-red-500/50"
            : "border-graysy-2 ring-blue-300"
        }`}
        placeholder={placeholder}
        {...register}
      />
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function Input({
  label,
  placeholder,
  errMessage,
  register,
  type,
  disabled,
  optional,
  newFont,
  bottom,
  description,
  widthDate,
  widthSplit,
  widthRTRW,
  must,
  newBigFont,
  value,
  className,
  opsi,
}) {
  return (
    <div className={`grid text-black`}>
      <label
        className={`capitalize font-normal pb-1 text-sm  ${
          newFont && "font-card"
        } ${newBigFont && "text-xl text-black font-normal"}`}
      >
        {label}
        {must && <span className="text-lg text-[#A21D21]">* </span>}
        {optional && (
          <span className="text-xs text-graysy-3"> ( tidak wajib ) </span>
        )}
        {opsi && <span className="text-xs text-graysy-3"> (opsional) </span>}
      </label>
      <input
        className={`border rounded-md p-2 text-blacksy-2 outline-none focus:ring transition ${className} ${
          errMessage
            ? "border-red-500 ring-red-500/50"
            : "border-graysy-2 ring-blue-300"
        } 
        ${disabled ? "bg-graysy-2" : "bg-graysy-4"}
        ${newFont && "font-card"}  ${bottom && "mb-0"} ${
          widthDate && "w-1/2"
        } ${widthRTRW && "w-[60px]"} ${widthSplit && "w-full"}`}
        placeholder={placeholder}
        type={type}
        {...register}
        disabled={disabled}
        value={value}
      />

      {description && (
        <span className="mt-1 text-base text-slate-800">{description}</span>
      )}
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputSecondary({
  label,
  placeholder,
  errMessage,
  register,
  type,
  textRight,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">{label}</label>
      <input
        className={`border bg-graysy-4 rounded-md pt-2 pb-2 pl-2 pr-9 text-blacksy-2 outline-none focus:ring transition ${
          errMessage
            ? "border-red-500 ring-red-500/50"
            : "border-graysy-2 ring-blue-300"
        }`}
        placeholder={placeholder}
        type={type}
        {...register}
      />
      <span className="absolute font-semibold bottom-6 right-3 text-graysy-3">
        {textRight}
      </span>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputMoney({
  label,
  errMessage,
  placeholder,
  name,
  rules,
  control,
  newFont,
  must,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">
        {label}
        {must && <span className="text-lg text-redsy-1">* </span>}
      </label>

      <span
        className={`absolute bottom-6 left-2 text-graysy-3 font-semibold ${
          newFont && "font-card"
        }`}
      >
        Rp
      </span>

      <div>
        <Controller
          name={name}
          rules={rules}
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <NumberFormat
              className={`border bg-graysy-4 rounded-md pt-2 pb-2 pl-10 pr-2 text-blacksy-2 w-full outline-none focus:ring transition 
              ${newFont && "font-card"}
              ${
                errMessage
                  ? "border-red-500 ring-red-500/50"
                  : "border-graysy-2 ring-blue-300"
              }`}
              thousandSeparator
              placeholder={placeholder}
              value={value}
              getInputRef={ref}
              onValueChange={({ value }) => onChange({ target: { value } })}
            />
          )}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputFile({
  label,
  errMessage,
  placeholder,
  register,
  disabled,
  optional,
  accept,
  must,
  newBigFont,
}) {
  return (
    <div className={`grid text-blacksy-2`}>
      <label
        className={`text-sm font-semibold capitalize ${
          newBigFont && "text-xl text-blacksy-1 font-semibold"
        }`}
      >
        {label}
        {must && <span className="text-xl text-redsy-1">* </span>}
        {optional && (
          <span className="text-xs text-graysy-3"> ( tidak wajib ) </span>
        )}
      </label>
      <div>
        <input
          className={`border rounded-md p-2 text-blacksy-2 w-full file:!bg-white file:border file:ring-0 outline-none focus:ring transition ${
            errMessage ? "border-red-500 ring-red-500/50" : "border-graysy-2"
          } ${disabled ? "bg-graysy-2 file:!bg-graysy-2" : "bg-graysy-4"}`}
          placeholder={placeholder}
          type="file"
          {...register}
          accept={accept}
          disabled={disabled}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputSelect({
  label,
  errMessage,
  field,
  opsi,
  placeholder,
  selectData,
  icon,
  newFont,
  must,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-normal leading-6 capitalize">
        {label}
        {opsi && (
          <span className="text-sm text-black leading-6 font-normal">
            (Opsional){" "}
          </span>
        )}
        {must && <span className="text-lg text-[#A21D21]">* </span>}
      </label>
      {/* <select
        // {...register}
        className={`border-2 bg-graysy-4 rounded-md p-2 text-blacksy-2 w-full ${
          errMessage ? 'border-redsy-2' : 'border-graysy-2'
        }`}
      >
        <option value="" disabled selected>
          {placeholder}
        </option>
        {selectData.map(e => (
          <option value={e.value}>
            <div className="bg-redsy-1">{e.label}</div>
          </option>
        ))}
      </select> */}
      <div
        className={`border bg-graysy-4/30 rounded-md text-blacksy-2 w-full focus-within:ring ${
          errMessage
            ? "border-red-500 ring-red-500/50"
            : "border-graysy-2 ring-blue-300"
        } ${newFont && "font-card"}`}
      >
        <Select
          // defaultValue={selectData[0]}
          options={selectData}
          components={icon}
          placeholder={placeholder}
          id="long-value-select"
          instanceId="long-value-select"
          {...field}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputSelectTesDua({
  options,
  value,
  onChange,
  label,
  errMessage,
  placeholder,
  must,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">
        {label}
        {must && <span className="text-lg text-redsy-1">* </span>}
      </label>
      <div
        className={`border bg-graysy-4/30 rounded-md text-blacksy-2 w-full focus-within:ring ${
          errMessage
            ? "border-red-500 ring-red-500/50"
            : "border-graysy-2 ring-blue-300"
        }`}
      >
        <Select
          options={options}
          value={value}
          onChange={onChange} // Just call the onChange function without the event object
          placeholder={placeholder}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputRadio({
  label,
  disabled,
  options,
  errMessage,
  field,
  radioFlex,
  must,
}) {
  return (
    <div className="grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">
        {label}
        {must && <span className="text-lg text-redsy-1">* </span>}
      </label>
      <div
        className={`gap-1 md:gap-4 mt-3 ${
          radioFlex && "flex flex-col md:flex-row"
        }`}
      >
        {options.map((option, i) => (
          <div key={i}>
            <input
              name={field?.name}
              type="radio"
              onChange={() => field.onChange(option)}
              disabled={disabled}
              checked={option.value == field?.value?.value}
            />
            <div
              onClick={(elm) => {
                elm.target.previousElementSibling.click();
                elm.target.previousElementSibling.focus();
              }}
              className="inline-block pb-2 pl-2"
            >
              <span
                className={`text-xs md:text-sm text-red-500 ${
                  errMessage ? "visible" : "invisible"
                }`}
              >
                {errMessage || "."}
              </span>
              {option.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Checkbox({
  label,
  description,
  optional,
  disabled,
  options,
  errMessage,
  field,
  gridDisplay,
  must,
}) {
  const [selected, setSelected] = useState(field.value || []);

  // useEffect(() => {
  //   setSelected(field.value || []);
  // }, [field])

  const handleChange = (data) => {
    const newData = selected.includes(data)
      ? selected.filter((e) => e !== data)
      : [...selected, data];

    setSelected(newData);
    field.onChange(newData);
  };

  return (
    <div>
      <label
        className={`capitalize font-semibold ${gridDisplay && "font-card"}`}
      >
        {label}
      </label>
      {must && <span className="text-lg text-redsy-1">* </span>}

      <p
        className={`text-sm text-blacksy-3 ${
          gridDisplay && "font-card-italic"
        }`}
      >
        {description}
      </p>
      <div
        className={`gap-4 mt-3 ${
          gridDisplay && "grid md:grid-cols-2 gap-0 mt-0"
        }`}
      >
        {options.map((option, i) => (
          <div className={`relative flex items-center py-2`} key={i}>
            <input
              className={`peer relative appearance-none w-5 h-5 border rounded-sm checked:bg-redsy-1 hover:ring-redsy-1 hover:ring focus:ring
              peer shrink-0 after:absolute after:left-0 after:top-0 after:h-full after:w-full after:bg-[url('/icons/check.svg')] after:bg-[length:40px] after:bg-center after:bg-no-repeat after:content-[''] focus:outline-none`}
              name={field?.name}
              type="checkbox"
              // onChange={() => field.onChange(option)}
              onChange={() => handleChange(option.value)}
              disabled={disabled}
              checked={selected.includes(option.value)}
            />
            <label
              className={`capitalize text-md pl-2 ${
                optional && "font-card text-sm md:text-base"
              } ${gridDisplay && "font-card text-sm md:text-base px-4"}`}
              onClick={(elm) => {
                elm.target.previousElementSibling.click();
              }}
            >
              {option.label}
            </label>
          </div>
        ))}
        <span
          className={`text-xs text-red-500 ${
            errMessage ? "visible" : "invisible"
          }`}
        >
          {errMessage || "."}
        </span>
      </div>
    </div>
  );
}

export function InputPercent({
  label,
  errMessage,
  placeholder,
  name,
  rules,
  control,
  newFont,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">{label}</label>
      <span
        className={`absolute bottom-6 right-2 text-graysy-3 font-semibold ${
          newFont && "font-card"
        }`}
      >
        %
      </span>
      <div>
        <Controller
          name={name}
          rules={rules}
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <NumberFormat
              className={`border bg-graysy-4 rounded-md pt-2 pb-2 pl-10 pr-2 text-blacksy-2 w-full outline-none focus:ring transition 
              ${newFont && "font-card"}
              ${
                errMessage
                  ? "border-red-500 ring-red-500/50"
                  : "border-graysy-2 ring-blue-300"
              }`}
              thousandSeparator
              placeholder={placeholder}
              value={value}
              getInputRef={ref}
              onValueChange={({ value }) => onChange({ target: { value } })}
            />
          )}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputYears({
  label,
  errMessage,
  placeholder,
  name,
  rules,
  control,
  newFont,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">{label}</label>
      <span
        className={`absolute bottom-6 right-2 text-graysy-3 font-semibold ${
          newFont && "font-card"
        }`}
      >
        Tahun
      </span>
      <div>
        <Controller
          name={name}
          rules={rules}
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <NumberFormat
              className={`border bg-graysy-4 rounded-md pt-2 pb-2 pl-10 pr-2 text-blacksy-2 w-full outline-none focus:ring transition 
              ${newFont && "font-card"}
              ${
                errMessage
                  ? "border-red-500 ring-red-500/50"
                  : "border-graysy-2 ring-blue-300"
              }`}
              thousandSeparator
              placeholder={placeholder}
              value={value}
              getInputRef={ref}
              onValueChange={({ value }) => onChange({ target: { value } })}
            />
          )}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function InputArea({
  label,
  errMessage,
  placeholder,
  name,
  rules,
  control,
  newFont,
  must,
}) {
  return (
    <div className="relative grid text-blacksy-2">
      <label className="text-sm font-semibold capitalize">
        {label}

        {must && <span className="text-lg text-redsy-1">* </span>}
      </label>

      <span
        className={`absolute bottom-6 right-2 text-graysy-3 font-semibold ${
          newFont && "font-card"
        }`}
      >
        M&#xb2;
      </span>

      <div>
        <Controller
          name={name}
          rules={rules}
          control={control}
          render={({ field: { ref, value, onChange } }) => (
            <NumberFormat
              className={`border bg-graysy-4 rounded-md pt-2 pb-2 p-2 pr-2 text-blacksy-2 w-full outline-none focus:ring transition 
              ${newFont && "font-card"}
              ${
                errMessage
                  ? "border-red-500 ring-red-500/50"
                  : "border-graysy-2 ring-blue-300"
              }`}
              thousandSeparator
              placeholder={placeholder}
              value={value}
              getInputRef={ref}
              onValueChange={({ value }) => onChange({ target: { value } })}
            />
          )}
        />
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}

export function CheckboxImage({
  label,
  description,
  disabled,
  options,
  errMessage,
  field,
}) {
  const [selected, setSelected] = useState(field.value || []);
  const [clicked, setClicked] = useState(false);

  const handleChange = (data) => {
    const newData = selected.includes(data)
      ? selected.filter((e) => e !== data)
      : [...selected, data];

    setSelected(newData);
    field.onChange(newData);
  };

  return (
    <div>
      <label className={`capitalize font-semibold`}>{label}</label>
      <p className={`text-sm text-blacksy-3`}>{description}</p>
      <div className={`grid md:grid-cols-2 gap-4 mt-0`}>
        {options.map((option, i) => (
          <div
            className={`relative flex items-center py-2 cursor-pointer hover:ring-blue-300 hover:rounded-md hover:ring-2 focus:ring peer ${
              selected.includes(option.value)
                ? "rounded-md ring-2 ring-green-500"
                : "ring-0"
            }`}
            key={i}
          >
            <div
              className="flex flex-row gap-1 items-center font-card px-4"
              onClick={() => {
                setClicked(true);
                handleChange(option.value);
              }}
            >
              <img
                loading="lazy"
                src={option.image}
                className="w-20 h-20 md:w-24 md:h-24 bg-cover bg-center bg-no-repeat rounded-md"
              />
              <div className="flex flex-col space-y-0.5">
                <label
                  className={`capitalize text-md pl-2 font-card text-sm md:text-base font-semibold px-4`}
                >
                  {option.label}
                </label>
                <div className="px-2 space-y-1 text-xs md:text-sm">
                  <p>{option.type}</p>
                  <p>{option.descLabel}</p>
                  <Buttons
                    size={"sm"}
                    disabled
                    className="font-card rounded-full shadow font-medium text-white bg-red-500"
                    title={`${option.unit} Unit Tersisa`}
                    img="/icons/vector.svg"
                  />
                  <p>Harga</p>
                  <div className="flex flex-row">
                    <p className="text-xs md:text-base whitespace-nowrap font-semibold">
                      {option.price}
                    </p>
                    <p className="line-through text-xs md:text-base whitespace-nowrap font-semibold pr-2">
                      {option.normal}
                    </p>
                    <p className="text-redsy-1 text-xs md:text-base whitespace-nowrap font-semibold">
                      {option.discount}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex ml-auto mr-2 mb-auto">
              {clicked && (
                <input
                  className={`peer relative appearance-none w-5 h-5 border rounded-sm checked:bg-green-500 hover:ring-blue-300 hover:ring focus:ring
              peer shrink-0 after:absolute after:left-0 after:top-0 after:h-full after:w-full after:bg-[url('/icons/check.svg')] after:bg-[length:40px] after:bg-center after:bg-no-repeat after:content-[''] focus:outline-none`}
                  name={field?.name}
                  type="checkbox"
                  // onChange={() => handleChange(option.value)}
                  disabled={disabled}
                  checked={selected.includes(option.value)}
                />
              )}
            </div>
          </div>
        ))}
        <span
          className={`text-xs text-red-500 ${
            errMessage ? "visible" : "invisible"
          }`}
        >
          {errMessage || "."}
        </span>
      </div>
    </div>
  );
}
