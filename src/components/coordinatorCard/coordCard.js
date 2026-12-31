import React, { useState } from 'react';
import styles from './coordCard.module.css';
import Image from 'next/image';
import { BsGithub, BsLinkedin } from 'react-icons/bs';

const defaultPhoto = '/home/coordImage.png';

function MemberPhoto({ fileId, name, size, className }) {
  const [failedId, setFailedId] = useState(null);
  const id = fileId?.trim();
  const hasPhoto = id && id !== 'NA' && /^[\w-]+$/.test(id);
  const showThumbnail = hasPhoto && id !== failedId;
  const image = (
    <Image
      width={size}
      height={size}
      className={className}
      src={showThumbnail ? `https://lh3.googleusercontent.com/d/${id}=w400` : defaultPhoto}
      referrerPolicy="no-referrer"
      onError={showThumbnail ? () => setFailedId(id) : undefined}
      unoptimized
      alt=""
    />
  );

  if (!hasPhoto) return image;

  return (
    <a
      className={styles.photoLink}
      href={`https://drive.google.com/file/d/${id}/view`}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${name}'s photo in Google Drive`}>
      {image}
    </a>
  );
}

const CoordCard = ({ coordName, coordImage, coordCommittee, coordLinkedIn, coordGitHub, coordCFHandle }) => {
  return (
    <div className={styles.coordCard}>
      <MemberPhoto fileId={coordImage} name={coordName} size={100} className={styles.coordImage} />
      <div className={styles.coordName}>{coordName}</div>
      <p>{coordCommittee}</p>
      <div className={styles.coordIcon}>
        {coordLinkedIn && coordLinkedIn !== 'NA' && (
          <a target="_blank" referrerPolicy="no-referrer" href={coordLinkedIn}>
            <BsLinkedin color="white" />
          </a>
        )}
        {coordGitHub && coordGitHub !== 'NA' && (
          <a
            target="_blank"
            referrerPolicy="no-referrer"
            href={coordGitHub}
            style={{ marginLeft: '10px' }}>
            <BsGithub color="white" />
          </a>
        )}
        {coordCFHandle && coordCFHandle !== 'NA' && (
          <a
            target="_blank"
            referrerPolicy="no-referrer"
            href={coordCFHandle}
            style={{ marginLeft: '10px' }}>
			<Image src={"/home/Codeforces.png"} width={16} height={16} style={{filter: "invert(1)"}}/>
          </a>
        )}
      </div>
    </div>
  );
};

const SubCoordCard = ({ coordName, coordImage, coordLinkedIn }) => {
  return (
    <div className={styles.subCoordCard}>
      <MemberPhoto fileId={coordImage} name={coordName} size={30} className={styles.subCoordImage} />
      <span className={styles.subCoordName}>{coordName}</span>
      {coordLinkedIn && coordLinkedIn !== 'NA' && (
        <a href={coordLinkedIn} target="_blank" referrerPolicy="no-referrer">
          <BsLinkedin color="white" />
        </a>
      )}
    </div>
  );
};

export { CoordCard, SubCoordCard };
