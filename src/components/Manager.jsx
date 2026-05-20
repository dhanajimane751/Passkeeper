import React from 'react'
import Copyicon from './Copyicon';
import { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from "uuid";
import toast, { Toaster } from 'react-hot-toast';

const Manager = () => {
    const [details, setdetails] = useState([]);
    useEffect(() => {
        if (localStorage.getItem("oppass")) {
            const data = localStorage.getItem("oppass");
            setdetails(JSON.parse(data));
        }

    }, [])

    const ref = useRef();
    const [detail, setdetail] = useState({ site: "", username: "", password: "" });
    const showpass = () => {
        if (ref.current.type === "password") {
            ref.current.type = "text";
        }
        else {
            ref.current.type = "password";
        }
        console.log(ref.current.type)
    }
    const save = (e) => {
        let sitelen = detail.site.length;
        let usernamelen = detail.username.length;
        let passlen = detail.password.length;
        if (sitelen>3 && usernamelen>3 && passlen>3) {


            console.log(sitelen + usernamelen + passlen)
            let id = uuidv4();
            console.log("clicked");
            setdetails([...details, { ...detail, ["id"]: id }]);
            setdetail({ site: "", username: "", password: "" });
            console.log(details);
            localStorage.setItem("oppass", JSON.stringify([...details, { ...detail, ["id"]: id }]));
            saved();
        }
        else{
            
            lengtherror();
        }

    }
    const handlechange = (e) => {
        setdetail({ ...detail, [e.target.name]: e.target.value });
        console.log(detail)
    }
    const copy = (text) => {
        console.log(text);
        navigator.clipboard.writeText(text);
        copied();
    }
    const handledelete = (id) => {
        let c = confirm("U want to really delete , ID:" + id);
        if (c) { actualdelete(id);deleted(); }
    }
    const actualdelete = (id) => {

        console.log("Deleting Started")
        const newdetails = details.filter((item) => {
            return (id !== item.id);
        })
        setdetails(newdetails);
        localStorage.setItem("oppass", JSON.stringify(newdetails));



    }
    const handleedit = (id) => {
        const newdetail = details.find((item) => {
            return (item.id === id);
        })
        actualdelete(id);
        setdetail(newdetail);
    }
    const saved = () =>toast.success('Successfully saved!');
    const deleted = () =>toast.success('Successfully Deleted!');
    const lengtherror = ()=> toast.error("Min 4 chars required");
    const copied = ()=> toast('Copied!', {
  icon: '👏',
});;


    return (
        <>
            <div className='bg-green-100 p-3 flex flex-col justify-center items-center gap-5 '>
                <h1 className=' text-2xl mx-2 font-extrabold text-center text-green-500 md:[-webkit-text-stroke:1px_black]'>
                    Add New Password Entry 🔐
                </h1>
                <div className="sitediv   w-full flex justify-center">
                    <input onChange={(e) => { handlechange(e) }} type="text" value={detail.site} name="site" id="site" placeholder='URL' className='border border-black md:w-1/2 rounded-lg p-2 font-bold font-serif' />
                </div>
                <div className="detailsdiv flex flex-col md:flex md:flex-row gap-4 justify-center items-center   w-full">
                    <input onChange={(e) => { handlechange(e) }} type="text" value={detail.username} name="username" id="username" placeholder='Username' className='border border-black md:w-2/5 rounded-lg p-2 font-bold font-serif' />
                    <div className='relative'>
                        <input onChange={(e) => { handlechange(e) }} ref={ref} type="password" value={detail.password} name="password" id="password" placeholder="Password" className='border border-black rounded-lg p-2 font-bold font-serif  ' />
                        <span onClick={showpass} className='absolute right-1 top-3'>
                            <lord-icon
                                src="https://cdn.lordicon.com/dicvhxpz.json"
                                trigger="click"
                                state="hover-look-around"
                                colors="primary:#121331,secondary:#545454"
                                style={{ width: "20px", height: "20px" }}>
                            </lord-icon>
                        </span>
                    </div>
                </div>
                <div>
                    <button onClick={save} className='border border-2 border-black py-1 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 flex justify-center items-center gap-1 font-extrabold text-white hover:scale-105 '>
                        <span>
                            <img width={30} src="/save.png" alt="" />
                        </span>
                        <span>
                            SAVE
                        </span>

                    </button>
                </div>
            </div>

            <div className='flex justify-center bg-green-100 min-h-[36vh] md:min-h-[48.2vh]'>
                {details.length === 0 && <div className='text-red-600'>No items to Display</div>}
                {details.length > 0 &&
                    <div className='max-w-screen'>

                        <h1 className=' text-2xl mx-2 font-extrabold text-center text-green-500 md:[-webkit-text-stroke:1px_black] py-4'>
                            Your Saved Credentials 🔒
                        </h1>
                        <table border={1} className=' m-1 borde not-placeholder-shown:border-collapse text-black font-bold border-white bg-cyan-200'>
                            <thead>
                                <tr className='border border-white p-1 h-0.5 '>
                                    <th className='border border-white overflow-hidden p-1 w-2xs text-wrap'>Site</th>
                                    <th className='border border-white p-1'>Username</th>
                                    <th className='border border-white p-1 text-red-700'>Password</th>
                                    <th className='border border-white p-1'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {details.map((item) => {
                                    return (

                                        <tr key={item.id} className='border border-white
                                         max-h-0.5'>
                                            <td className='  max-w-96'>
                                                <div className='flex justify-between items-center'>

                                                    <span className='break-all'>{item.site} {" "}</span>
                                                    <span onClick={() => { copy(item.site) }} >

                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/hmpomorl.json"
                                                            trigger="click"
                                                            style={{ width: "20px", height: "20px" }}>
                                                        </lord-icon>
                                                    </span>
                                                </div>
                                            </td>
                                            <td className=' max-w-48 border border-white'>
                                                <div className=' flex justify-between items-center'>

                                                    <span className='break-all '>{item.username} </span>
                                                    <span onClick={() => { copy(item.username) }} >

                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/hmpomorl.json"
                                                            trigger="click"
                                                            style={{ width: "20px", height: "20px" }}>
                                                        </lord-icon>
                                                    </span>
                                                </div>
                                            </td>
                                            <td className='max-w-48 border border-white'>
                                                <div className='flex justify-between items-center'>

                                                    <span className='break-all'>{"*".repeat(item.password.length)} </span>
                                                    <span onClick={() => { copy(item.password) }} >

                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/hmpomorl.json"
                                                            trigger="click"
                                                            style={{ width: "20px", height: "20px" }}>
                                                        </lord-icon>
                                                    </span>
                                                </div>
                                            </td>
                                            <td className=' border border-white'>
                                                <div className='flex gap-3'>

                                                    <div onClick={() => { handleedit(item.id) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/exymduqj.json"
                                                            trigger="click"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon>
                                                    </div>
                                                    <div onClick={() => { handledelete(item.id) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                                            trigger="click"
                                                            colors="primary:#e83a30,secondary:#e83a30"
                                                            style={{ width: "25px", height: "25px" }}>
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                }

            </div>
        </>
    )
}


export default Manager
