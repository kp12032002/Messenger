import c1 from "../Assets/Images/c1.jpg"
import c2 from "../Assets/Images/c2.jpg"
import c3 from "../Assets/Images/c3.jpg"
import c4 from "../Assets/Images/c4.jpg"
import c5 from "../Assets/Images/c5.jpg"
import c6 from "../Assets/Images/c6.jpg"
import c7 from "../Assets/Images/c7.jpg"
import c8 from "../Assets/Images/c8.jpg"
import c9 from "../Assets/Images/c9.jpg"
import c10 from "../Assets/Images/c10.jpg"

function Message() {

    var pplProfile = [
        {
            pImage: c1 ,
            pName: "Jade",
            pDesc: "Ankooheyy!",
            pTime: "11:30 PM"
        }, 
        {
            pImage: c2,
            pName: "Jim",
            pDesc: "Let's meet near the clinic.",
            pTime: "2:34 PM"
        }, 
        {
            pImage: c3,
            pName: "Keny",
            pDesc: "Boyd, I'm goind to the woods with Jim to grab food for us.",
            pTime: "1:59 PM"
        }, 
        {
            pImage: c4,
            pName: "Sara",
            pDesc: "They said to do it.",
            pTime: "11:29 PM"
        }, 
        {
            pImage: c5,
            pName: "Tabitha",
            pDesc: "Jade, those children's constantly said Ankoheyy.",
            pTime: "7:35 PM"
        }, 
        {
            pImage: c6,
            pName: "Victor",
            pDesc: "Meet me at faraway tree:)",
            pTime: "Yesterday"
        }, 
        {
            pImage: c7,
            pName: "Randel",
            pDesc: "I'm gonna stay at the clinic from today.",
            pTime: "Yesterday"
        },  
        {
            pImage: c10,
            pName: "Boyd",
            pDesc: "There will be a meeting at Diner",
            pTime: "Yesterday"
        }
    ]

    return (
        <div className="parentContainer">

            <div className="container">
                
                <div className="search">
                    <input type="text" placeholder="Search..." />
                    <i className="fa-solid fa-magnifying-glass" style={{ color: "rgb(0,0,0)" }}></i>
                </div>

                <div>
                    {
                        pplProfile.map(function (item) {
                            return (
                                <div className="chatList">
                                    <div className="profile">
                                        <img className="profileImg" src={item.pImage} alt="img1" />
                                    </div>

                                    <div className="chatData">
                                        <div>
                                            <h2>{item.pName}</h2>
                                            <p>{item.pDesc}</p>
                                        </div>

                                        <div className="timeStar">
                                            <p>{item.pTime}</p>
                                            <p>★</p>
                                        </div>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>


            </div>

        </div>

    );


}

export default Message