import React, { useEffect, useRef } from 'react';

import { styled } from '@mui/material/styles';

import {
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Box,
    TextField,
    InputAdornment,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';

import logo from '../../../assets/Images/google-keep-logo.png';

import { useLocation } from 'react-router-dom';

const Navbar = styled(AppBar)`
    z-index: ${props => props.theme.zIndex.drawer + 1};
    background-color: #fff;
    box-shadow: inset 0 -1px 0 0 #dadce0;
`;

const Heading = styled(Typography)`
    color : #5f6368;
    font-size: 22px;
    padding: 0 0 0 15px;
`;

const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

const Header = ({ handleDrawer, open }) => {

    const location = useLocation();
    const pathName = capitalize(location.pathname.substring(1));

    const searchRef = useRef(null);

    // Global '/' shortcut focuses the search bar
    useEffect(() => {
        const onKeyDown = (e) => {
            const active = document.activeElement;
            const tag = active?.tagName?.toLowerCase();
            const isTyping = tag === 'input' || tag === 'textarea' || active?.isContentEditable;
            if (isTyping) return;
            if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
                e.preventDefault();
                if (searchRef.current) {
                    searchRef.current.focus();
                    // Select existing text for quick overwrite
                    if (typeof searchRef.current.select === 'function') searchRef.current.select();
                }
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    return (
        <Navbar open={open}>
            <Toolbar>
                <IconButton
                    onClick={handleDrawer}
                    edge="start"
                    sx={{ marginRight: 5 }}>
                    <MenuIcon />
                </IconButton>
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
  { pathName ? '' : <img src={logo} alt="logo" style={{ width: 30 }} /> }
  <Heading>notedude</Heading>
  {/* Flex container to center the search bar */}
  <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <TextField
      size="small"
      placeholder="Search notes"
      inputRef={searchRef}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          // Blur the search input and signal Neutral mode
          if (searchRef.current && typeof searchRef.current.blur === 'function') {
            // Defer blur to keep activeElement as input during this event
            setTimeout(() => searchRef.current && searchRef.current.blur(), 0);
          }
          window.dispatchEvent(new CustomEvent('notes-go-neutral'));
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          // Clear field, clear results, blur, and go neutral
          if (searchRef.current) {
            searchRef.current.value = '';
            // notify listeners that query is cleared
            window.dispatchEvent(new CustomEvent('notes-search', { detail: '' }));
            setTimeout(() => searchRef.current && searchRef.current.blur(), 0);
          }
          window.dispatchEvent(new CustomEvent('notes-go-neutral'));
        }
      }}
      onChange={(e) => {
        const query = e.target.value;
        window.dispatchEvent(new CustomEvent('notes-search', { detail: query }));
      }}
      sx={{
        width: '500px',
        '& .MuiOutlinedInput-root': { backgroundColor: 'transparent', margin: '0 auto' },
        '& .MuiInputBase-root': { width: '100%', maxWidth: '500px' }
      }}
    />
  </Box>
</Box>
            </Toolbar >
        </Navbar>
    )
}

export default Header;
