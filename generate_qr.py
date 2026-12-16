import qrcode, sys, os

def generate_qr(url: str, output_path: str = "menu_qr.png"):
    """Genera un código QR PNG para la URL dada.
    
    Parámetros:
        url (str): URL a codificar.
        output_path (str): Ruta donde guardar el PNG.
    """
    qr = qrcode.QRCode(
        version=2,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")
    img.save(output_path)
    print(f"QR guardado en {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python generate_qr.py <url> [output_path]")
        sys.exit(1)
    url = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else "menu_qr.png"
    generate_qr(url, out)
