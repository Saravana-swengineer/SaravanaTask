import { useState, useEffect } from 'react';
import { VStack, Button, Spinner, Text } from '@chakra-ui/react';
import UserCard from './UserCard';
import SearchBox from './SearchBox';
import AddUserButton from './AddUserButton';
import { fetchUsers } from '../services/api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    const data = await fetchUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const handleAdd = () => {
    const newUser = {
      id: Date.now(),
      firstName: 'XXX',
      lastName: 'XXX',
      company: { name: 'XYZ', title: 'Developer' },
      address: { city: 'Unknown' },
    };
    setUsers([newUser, ...users]);
  };

  const filteredUsers = users.filter(user =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    user.company?.name?.toLowerCase().includes(search.toLowerCase()) ||
    user.company?.title?.toLowerCase().includes(search.toLowerCase()) ||
    user.address?.city?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <VStack spacing={4} align="stretch">
      <SearchBox search={search} setSearch={setSearch} />
      <AddUserButton onAdd={handleAdd} />
      <Button colorScheme="blue" mb={4} onClick={loadUsers}>
        Refresh
      </Button>
      {loading ? (
        <Spinner size="xl" />
      ) : filteredUsers.length === 0 ? (
        <Text>No data found</Text>
      ) : (
        filteredUsers.map(user => (
          <UserCard key={user.id} user={user} onDelete={handleDelete} />
        ))
      )}
    </VStack>
  );
};

export default UserList;
