import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const Validation = Yup.object({
  name: Yup.string()
  .max(15, 'Must be 15 characters or less')
  .min(3, 'Must be 3 characters or more')
  .required('Required'),
  age: Yup.number()
  .required('Required'),
})

interface UserData {
  name: string;
  age: string;
}

const App = () => {
  const [data, setData] = useState<UserData[]>([]);
  const { resetForm, handleSubmit, values: { name, age }, handleChange, errors, touched } = useFormik<UserData>({
    initialValues: {
      name: '',
      age: '',
    },
    validationSchema: Validation,
    onSubmit: (submitedValue) => {
      console.log(submitedValue);
      setData((prev) => [...prev, submitedValue]);
      resetForm();
    },
  });

  const handleDelete = (indexToDelete: number) => {
    setData((prev) => prev.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={name} onChange={handleChange} placeholder="Name" />
        {errors.name && touched.name && <p>{errors.name}</p>}
        <input type="number" name="age" value={age} onChange={handleChange} placeholder="Age" />
        {errors.age && touched.age && <p>{errors.age}</p>}
        <button type="submit">Submit</button>
      </form>
      <div>
        {data.map((e, index) => {
          return (
            <div key={index}>
              <h1>{e.name}</h1>
              <p>{e.age}</p>
              <button onClick={() => handleDelete(index)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;