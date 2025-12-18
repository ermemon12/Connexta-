import { Box, Button, Flex } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

const Navigation = ({
  selectedTab,
  setSelectedTab,
  isMobile,
  setIsMenuOpen,
}) => {
  const handleClick = (tabIndex) => {
    setSelectedTab(tabIndex);
    if (isMobile) {
      setIsMenuOpen(false);
    }
  };

  const buttonStyle = (tabIndex) => ({
    variant: 'ghost',
    position: 'relative',
    fontWeight: 'semibold',
    fontSize: 'lg',
    color: selectedTab === tabIndex ? 'pink.500' : 'gray.600',
    _hover: {
      color: 'pink.400',
      bg: 'transparent',
      transform: 'translateY(-1px)',
    },
    _active: { bg: 'transparent' },
    _focus: { boxShadow: 'none' },
    transition: 'all 0.25s ease',
    mx: isMobile ? 0 : 3,
    mb: isMobile ? 3 : 0,
    onClick: () => handleClick(tabIndex),
  });

  return (
    <Flex
      direction={isMobile ? 'column' : 'row'}
      justify="center"
      align="center"
      flex="1"
    >
      {/* Home */}
      <Button as={Link} to="/" {...buttonStyle(0)}>
        Home
        {selectedTab === 0 && !isMobile && (
          <Box
            position="absolute"
            bottom="-6px"
            left="50%"
            transform="translateX(-50%)"
            w="24px"
            h="4px"
            bgGradient="linear(to-r, pink.400, purple.500)"
            borderRadius="full"
          />
        )}
      </Button>

      {/* About */}
      <Button as={Link} to="/about" {...buttonStyle(1)}>
        About
        {selectedTab === 1 && !isMobile && (
          <Box
            position="absolute"
            bottom="-6px"
            left="50%"
            transform="translateX(-50%)"
            w="24px"
            h="4px"
            bgGradient="linear(to-r, pink.400, purple.500)"
            borderRadius="full"
          />
        )}
      </Button>

      {/* Support */}
      <Button as={Link} to="/support" {...buttonStyle(2)}>
        Support
        {selectedTab === 2 && !isMobile && (
          <Box
            position="absolute"
            bottom="-6px"
            left="50%"
            transform="translateX(-50%)"
            w="24px"
            h="4px"
            bgGradient="linear(to-r, pink.400, purple.500)"
            borderRadius="full"
          />
        )}
      </Button>
    </Flex>
  );
};

export default Navigation;
