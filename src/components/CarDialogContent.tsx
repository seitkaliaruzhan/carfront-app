import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import type { Car } from '../types';

type DialogFormProps = {
  car: Car;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function CarDialogContent({ car, handleChange }: DialogFormProps) {
  return (
    <DialogContent>
      <Stack spacing={2} sx={{ mt: 1 }}>
        <TextField
          label="Brand"
          name="brand"
          value={car.brand}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Model"
          name="model"
          value={car.model}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Color"
          name="color"
          value={car.color}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Registration Number"
          name="registration_number"
          value={car.registration_number}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Year"
          name="year"
          type="number"
          value={car.year}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Price"
          name="price"
          type="number"
          value={car.price}
          onChange={handleChange}
          fullWidth
        />
      </Stack>
    </DialogContent>
  );
}

export default CarDialogContent;