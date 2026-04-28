import React from "react";

function Options({
  array,
  id,
  classname,
  name,
  required,
  onChange,
  ref,
  value,
}) {
  return (
    <select
      id={id}
      className={classname}
      required={required}
      onChange={onChange}
      ref={ref}
      value={value}
    >
      {array.map((item, index) => (
        <option key={index} value={item}>
          {name} {item}
        </option>
      ))}
    </select>
  );
}

export default Options;
