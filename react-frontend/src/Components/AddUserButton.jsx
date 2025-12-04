import { Button } from '@chakra-ui/react';

const AddUserButton = ({ onAdd }) => {
  return (
    <Button colorScheme="green" mb={4} onClick={onAdd}>
      + Add User
    </Button>
  );
};

export default AddUserButton;
