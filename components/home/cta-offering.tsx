import ButtonCTA from "../button-cta";
import Container from "../layout/container";

export default function CTAOffering() {
  return (
    <Container className="flex-col items-center ">
      <div className="flex flex-col justify-center items-center w-full gap-2.5 bg-[url(/core_value_background.webp)] p-9 rounded-lg bg-no-repeat bg-center bg-cover">
        <span className="text-5xl text-slate-50 font-bold text-center">
          Butuh Penawaran Harga atau <br />
          Konsultasi Teknis?
        </span>
        <span className="text-base text-slate-50 leading-6 text-center">
          Diskusikan kebutuhan fasilitas pengujian Anda secara mendalam—mulai
          dari pemilihan unit <br />
          instrumen analitis, perencanaan sistem integrasi, hingga skema garansi
          purna jual dan <br /> pendampingan aplikasi langsung oleh teknisi
          bersertifikat
        </span>
        <ButtonCTA title="Konsultasi Sekarang" />
      </div>
    </Container>
  );
}
