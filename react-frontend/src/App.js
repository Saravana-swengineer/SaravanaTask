import { Container, Heading } from '@chakra-ui/react';
import UserList from './Components/UserList';

function App() {
  return (
    <Container maxW="container.md" py={6}>
      <Heading mb={6}>User List</Heading>
      <UserList />
    </Container>
  );
}

export default App;
