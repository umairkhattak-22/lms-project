const Form = ({
  fields,
  formData,
  setFormData,
  onSubmit,
  buttonText
}) => {

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg">

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

        {fields.map((field, index) => (

          <input
            key={index}
            type={field.type}
            placeholder={field.placeholder}
            value={formData[field.name]}
            onChange={(e) =>
              setFormData({
                ...formData,
                [field.name]: e.target.value
              })
            }
            className="border p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

        ))}

      </div>

      <button
        onClick={onSubmit}
        className="mt-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition duration-300"
      >
        {buttonText}
      </button>

    </div>
  );
};

export default Form;