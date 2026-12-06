'use client';

import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

interface Props {
  url: string;
  fileName: string;
}

export function QrDownload({ url, fileName }: Props) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, { width: 512, margin: 2, errorCorrectionLevel: 'M' })
      .then((value) => {
        if (active) setDataUrl(value);
      })
      .catch(() => {
        if (active) setDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [url]);

  if (!dataUrl) return null;

  return (
    <div className="qr-box">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dataUrl} alt={`QR code for ${url}`} width={140} height={140} />
      <a className="btn btn-small btn-secondary" href={dataUrl} download={fileName}>
        Download QR
      </a>
    </div>
  );
}
