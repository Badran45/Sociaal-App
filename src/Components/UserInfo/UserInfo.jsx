import React from 'react'

const UserInfo = ({UserName,UserImg,CreateAt}) => {
  return (
    <>
      <div className="flex justify-between items-center">
          {/* avatar */}
          <div className="flex gap-2">
            <div className="avatar ">
              <div className=" rounded-full w-12">
                <img
                  className=" rounded-full"
                  src={UserImg}
                />
              </div>
            </div>
            <div>
              <h2>{UserName}</h2>
              <p>{CreateAt} </p>
            </div>
          </div>

          {/* setting */}
          <div>
            <i className="fa-solid fa-ellipsis"></i>
          </div>
        </div>






        
    
    
    
    
    
    
    </>
  )
}

export default UserInfo