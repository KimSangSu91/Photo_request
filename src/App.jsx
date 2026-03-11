import { useState } from 'react'
import { Camera, MessageSquare, MapPin, Send, Upload, ChevronRight } from 'lucide-react'

function App() {
  const [pins, setPins] = useState([])
  const [comments, setComments] = useState([])
  const [image, setImage] = useState(null)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(URL.createObjectURL(file))
    }
  }

  const handleImageClick = (e) => {
    if (!image) return
    const rect = e.target.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    
    const newPin = {
      id: Date.now(),
      x,
      y,
      comment: ''
    }
    setPins([...pins, newPin])
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <Camera size={24} />
          <span>사진보정요청시스템</span>
        </div>
        <div className="status-badge">MVP 개발 중</div>
      </header>

      <main className="main-content">
        <div className="editor-section">
          {!image ? (
            <div className="upload-placeholder">
              <label htmlFor="image-upload" className="upload-button">
                <Upload size={48} />
                <p>보정할 사진을 업로드하세요</p>
                <span>클릭하여 파일 선택</span>
              </label>
              <input 
                id="image-upload" 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload} 
                className="hidden-input" 
              />
            </div>
          ) : (
            <div className="image-canvas" onClick={handleImageClick}>
              <img src={image} alt="Retouch target" />
              {pins.map(pin => (
                <div 
                  key={pin.id} 
                  className="pin-marker" 
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  <MapPin size={24} color="#ff4d4d" fill="#ff4d4d" />
                  <div className="pin-tooltip">핀 {pins.indexOf(pin) + 1}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="sidebar">
          <div className="sidebar-header">
            <h3>피드백 & 코멘트</h3>
          </div>
          
          <div className="pin-list">
            <h4>요청 위치 ({pins.length})</h4>
            {pins.length === 0 ? (
              <p className="empty-msg">사진 위를 클릭하여 보정 요청 위치를 지정하세요.</p>
            ) : (
              pins.map((pin, index) => (
                <div key={pin.id} className="pin-item">
                  <div className="pin-id">Pin {index + 1}</div>
                  <textarea 
                    placeholder="여기에 보정 내용을 입력하세요..."
                    value={pin.comment}
                    onChange={(e) => {
                      const newPins = [...pins]
                      newPins[index].comment = e.target.value
                      setPins(newPins)
                    }}
                  />
                </div>
              ))
            )}
          </div>

          <div className="chat-section">
            <h4>채팅</h4>
            <div className="chat-messages">
              <div className="chat-bubble received">보정 요청을 기다리고 있습니다.</div>
            </div>
            <div className="chat-input">
              <input type="text" placeholder="메시지를 입력하세요..." />
              <button><Send size={18} /></button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
