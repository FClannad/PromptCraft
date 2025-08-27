import { Button, Input, Upload, message } from 'antd'
import './UserInfo.css'
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';
const { TextArea } = Input;
const getBase64 = (img, callback) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result));
    reader.readAsDataURL(img);
};
const beforeUpload = file => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
        message.error('You can only upload JPG/PNG file!');
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
        message.error('Image must smaller than 2MB!');
    }
    return isJpgOrPng && isLt2M;
};

export default function UserInfo() {

    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState();
    /**
    * 处理文件上传状态变化的回调函数
    *
    * @param {Object} info - 文件上传状态信息对象
    * @param {Object} info.file - 文件信息对象
    * @param {string} info.file.status - 文件状态，可能值包括 'uploading'（正在上传）和 'done'（上传完成）
    * @param {File} info.file.originFileObj - 文件对象
    */
    const handleChange = info => {
        if (info.file.status === 'uploading') {
            setLoading(true);
            return;
        }
        if (info.file.status === 'done') {
            // Get this url from response in real world.
            getBase64(info.file.originFileObj, url => {
                setLoading(false);
                setImageUrl(url);
            });
        }
    };

    const uploadButton = (
        <button style={{ border: 0, background: 'none' }} type="button">
            {loading ? <LoadingOutlined /> : <PlusOutlined />}
            <div style={{ marginTop: 8 }}>Upload</div>
        </button>
    );

    return (
        <div id='userInfo'>
            <div className='personalInfo'>
                <h2 className='title'>个人中心</h2>

                <div className='form-item'>
                    <label className='label'>用户头像:</label>
                    <Upload
                        name="avatar"
                        listType="picture-card"
                        className="avatar-uploader"
                        showUploadList={false}
                        action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                        beforeUpload={beforeUpload}
                        onChange={handleChange}
                    >
                        {imageUrl ? <img src={imageUrl} alt="avatar" style={{ width: '100%' }} /> : uploadButton}
                    </Upload>
                </div>

                <div className='form-item'>
                    <label className='label'>用户名:</label>
                    <Input type="text" placeholder="请输入用户名" />
                </div>

                <div className='form-item'>
                    <label className='label'>个人简介:</label>
                    <TextArea rows={4} />
                </div>

                <div className='submit-button'>
                    <Button className='btn'>取消</Button>
                    <Button type='primary' className='btn'>保存</Button>
                </div>
            </div>

        </div>
    )
}