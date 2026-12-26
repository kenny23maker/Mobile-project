import Field from './Field';

export default function DateField(props) {
  return (
    <Field
      placeholder="npr. 20.01.2027"
      keyboardType="numbers-and-punctuation"
      maxLength={11}
      {...props}
    />
  );
}
