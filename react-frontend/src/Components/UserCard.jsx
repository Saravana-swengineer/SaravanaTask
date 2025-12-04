import { Box, Text, Button } from '@chakra-ui/react';

const UserCard = ({ user, onDelete }) => {
  return (
    <Box borderWidth="1px" borderRadius="lg" p={4} mb={3}>
      <Text fontWeight="bold">{user.firstName} {user.lastName}</Text>
      <Text>Company: {user.company?.name || 'N/A'}</Text>
      <Text>Role: {user.company?.title || 'N/A'}</Text>
      <Text>Country: {user.address?.city || 'N/A'}</Text>
      <Button mt={2} colorScheme="red" size="sm" onClick={() => onDelete(user.id)}>
        Delete
      </Button>
    </Box>
  );
};

export default UserCard;
