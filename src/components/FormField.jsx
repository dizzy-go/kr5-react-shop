import TextField from '@mui/material/TextField';

export default function FormField({ name, label, error, form, onChange, ...props }) {
  return <TextField fullWidth name={name} id={`order-${name}`} label={label}
    value={form[name]} error={Boolean(error)} helperText={error}
    onChange={(event) => onChange(name, event.target.value)} {...props} />;
}
