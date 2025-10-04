import React , {useEffect ,useCallback} from "react";
import { useSocket } from "../providers/Socket";
import { usePeer } from "../providers/Peer";

export const RoomPage = () => {
    const {socket} = useSocket()
    const {peer,createOffer , createAnswer} = usePeer()

    const handleNewUserJoined = useCallback(async(data)=>{
        const {emailId} = data
        console.log("new user joined room" , emailId)
        const offer = await createOffer()
        socket.emit('call-user', {emailId, offer})
    },[createOffer,socket])

    const handleIncomingCall = useCallback(async(data)=> {
        const {from,offer} = data
        console.log("Incoming offer",from,offer)
        const ans = await createAnswer(offer)
        socket.emit('call-accepted',{emailId: from, ans})

    },[createAnswer,socket])

    useEffect(()=>{
        socket.on('user-joined',handleNewUserJoined)
        socket.on('incoming-call',handleIncomingCall)

        return ()=>{
            socket.off('user-joined',handleNewUserJoined)
            socket.off('incoming-call',handleIncomingCall)
        }
    },[socket])
    return <div className="room-page-container">
        <h1>Room Page</h1>
    </div>
}

export default RoomPage