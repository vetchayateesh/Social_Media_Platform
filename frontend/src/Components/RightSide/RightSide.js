import React, { useEffect, useState } from 'react';
import './RightSide.css';
import Home from '../../Img/home.png';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import Noti from '../../Img/noti.png';
import Comment from '../../Img/comment.png';
import TrendCard from '../TrendCard/TrendCard';
import ShareModal from '../ShareModal/ShareModal';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getSocket } from '../../services/socket';

const RightSide = () => {

    const [modalOpened, setModalOpened] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const { user } = useSelector((state) => state.authReducer.authData || {});

    useEffect(() => {
        if (!user?._id) {
            return;
        }

        const socket = getSocket();
        socket.emit('user:online', user._id);

        const onNotification = (payload) => {
            setNotifications((prev) => [payload, ...prev].slice(0, 5));
        };

        socket.on('notification:new', onNotification);

        return () => {
            socket.off('notification:new', onNotification);
        };
    }, [user?._id]);

    return (
        <div className='RightSide'>
            <div className="navIcons">

                <Link to='../home'>
                    <img src={Home} alt="" />
                </Link>

                <SettingsOutlinedIcon />
                <img src={Noti} alt="" />
                <img src={Comment} alt="" />
            </div>

            <div className='notificationPanel'>
                <h4>Notifications</h4>
                {notifications.length === 0 && <p>No new notifications</p>}
                {notifications.map((item, index) => (
                    <p key={`${item.createdAt}-${index}`}>{item.message}</p>
                ))}
            </div>

            <TrendCard />

            <div className="button rg-button" onClick={() => setModalOpened(true)}>
                Share
            </div>
            <ShareModal modalOpened={modalOpened} setModalOpened={setModalOpened} />

        </div>
    )
}

export default RightSide
