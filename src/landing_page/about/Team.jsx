import React from 'react';

function Team() {
    return (
        <div className="container mt-5">
      <div
        className="row text-center  p-3 "
        style={{ fontSize: "10px" }}
      >
        <h4>
          People
        </h4>
      </div>
      <div className="row  p-3" style={{lineHeight:2}}>
        <div className="col-6 text-center text-muted fs-6 p-3">
            <img src="media/images/photo.jpg" alt="Owener photo" style={{width:"50%" , borderRadius:"100%"}}/>
            <h4>Ashutosh Prajapati</h4>
            <p>Founder , CEO</p>
        </div>
        <div className="col-6  p-3">
            <p>Ashutosh bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
            <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
            <p>Playing Kabadi is his zen.</p>
        </div>
      </div>
    </div>
    );
}

export default Team;