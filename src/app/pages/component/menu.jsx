import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DensityMediumIcon from '@mui/icons-material/DensityMedium';
import HomeIcon from '@mui/icons-material/Home';
import ListIcon from '@mui/icons-material/List';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import FolderIcon from '@mui/icons-material/Folder';
import logo from '../../../shared/images/logo.svg';
import { Link } from 'react-router';
import PersonIcon from '@mui/icons-material/Person';

const Menu = () => {
    const [open, setOpen] = React.useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const menuItems = [
        { text: 'Login', path: '/', icon: <PersonIcon sx={{ color: 'white' }} /> },
        { text: 'Dashboard', path: '/Home', icon: <HomeIcon sx={{ color: 'white' }} /> },
        { text: 'Orders', path: '/Orders', icon: <InsertChartIcon sx={{ color: 'white' }} /> },
        { text: 'Products', path: '/Products', icon: <ListIcon sx={{ color: 'white' }} /> },
        { text: 'Other', path: '/About', icon: <FolderIcon sx={{ color: 'white' }} /> }
    ];

    const DrawerList = (
        <Box
            sx={{ width: 250 }}
            role="presentation"
            className="bg-[#1C2536] h-full text-white"
            onClick={toggleDrawer(false)}
        >
            <div className="flex justify-center p-4">
                <img src={logo} alt="Logo" className="w-32" />
            </div>
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton component={Link} to={item.path}>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} sx={{ color: 'white' }} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider sx={{ borderColor: '#334155', marginY: 2 }} />
        </Box>
    );

    return (
        <div>
            <Button onClick={toggleDrawer(true)}>
                <DensityMediumIcon />
            </Button>
            <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
                {DrawerList}
            </Drawer>
        </div>
    );
};

export default Menu;
