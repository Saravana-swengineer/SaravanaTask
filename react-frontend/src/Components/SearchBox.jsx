import { Input } from '@chakra-ui/react';

const SearchBox = ({ search, setSearch }) => {
  return (
    <Input
      placeholder="Search by name, company, role, or country"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      mb={4}
    />
  );
};

export default SearchBox;
