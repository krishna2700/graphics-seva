import React from "react";
import { Box, List, ListItem, Link, IconButton, Button } from "@chakra-ui/react";
import { CloseIcon } from "@chakra-ui/icons";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import sidebarConfig from "../config/sidebarConfig";

const Sidebar = ({ onClose, userRole }) => {
  const items = sidebarConfig[userRole] || [];
  const navigate = useNavigate();

  return (
    <Box
      position="fixed"
      left="0"
      top="0"
      bottom="0"
      width="250px"
      bg="gray.700"
      color="white"
      p={4}
      overflowY="auto"
      zIndex={10}
      display="flex"
      flexDirection="column"
    >
      <IconButton
        icon={<CloseIcon />}
        onClick={onClose}
        variant="ghost"
        color="white"
        aria-label="Close sidebar"
        mb={4}
        alignSelf="flex-end"
      />

      <List spacing={3} flex="1">
        {items.map((item) => (
          <ListItem key={item.path}>
            <Link
              as={RouterLink}
              to={item.path}
              display="block"
              px={3}
              py={2}
              borderRadius="md"
              _hover={{ bg: "gray.600", textDecoration: "none" }}
            >
              {item.name}
            </Link>
          </ListItem>
        ))}
      </List>

      {/* Seva Button — always visible at the bottom of the sidebar */}
      <Button
        mt={6}
        colorScheme="orange"
        size="md"
        width="full"
        borderRadius="md"
        fontWeight="bold"
        onClick={() => navigate("/seva")}
        _hover={{ bg: "orange.400", transform: "translateY(-2px)" }}
        transition="all 0.2s"
      >
        🙏 Seva
      </Button>
    </Box>
  );
};

export default Sidebar;
