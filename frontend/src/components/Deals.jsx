import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './navbar';
import { useNavigate } from 'react-router-dom';
import HeroBanner from './deals/HeroBanner';
import FlashDeals from './deals/FlashDeals';
import PromoBanner from './deals/PromoBanner';
import Footer from './deals/Footer';
import { useProductsContext } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/authContext';
import { useCountdown } from '../hooks/useCountdown';
import { buildAssetUrl } from './helper';

const flashDeals = [
  {
    title: 'Organic Hass Avocado',
    subtitle: 'Farm Direct • 2 Units',
    price: '$2.40',
    oldPrice: '$4.00',
    badge: '40% OFF',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBuwHDrCmt7b3joEpFNUy8arNiKIqfReu1zUENM-YSFPi0M4WoqFYbhlM5wb9De6cd8EQI33ofEh1LqkSrdFcOjRzCjxkDqfbTQ75CO_tuJjFgAW-LGx2pp9A8hvTPgexBib9R3q3mx_muB5YqwddYfkNpsIozOVzoHo1ppjU9JWKe97zSddARH4nknOrSWnSYcasFb17YfQ8zCGwL80cRIGL26XymmoFIpk2EVLEt2O8V2ESwaXA1lA6OGANRBl0tQY8btBYcvlGI',
  },
  {
    title: 'Farm Fresh Whole Milk',
    subtitle: 'Dairy Best • 1L',
    price: '$1.50',
    oldPrice: '$2.00',
    badge: '25% OFF',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDXSTzUvXfj2KZb1nrEgetthTx3VKYRitedGm9N_kVqYFdwH3CyxdINwzp6SA6a6VC7iyFfyaZZW9Tau1h0Jy71WlPjfbLLgDsLVOL3b1bFM4miCG2G39ue-5QhunqHGDo8WBemIhMte3DSY8rIyBS8sId6qG2mbqQ2W0G6-37ghajxqiRqae4aYRhwN8W_kpeGuL-qREg05fwjJuq8ubxDjUrr9mJ3tn0rJ6i09Pf4_S98DbKqv74wFmNaoWgpyJKIahSNimt74RM',
  },
  {
    title: 'Local Cherry Tomatoes',
    subtitle: 'Grown with Love • 250g',
    price: '$1.25',
    oldPrice: '$2.50',
    badge: '50% OFF',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIoV5SNcdMTXLG5CwdSSsEzJZev6HLLbR2Z5KQHKaC-DIBdMRZ3tBzdFW5qA_ddUpWj1rg8hjFDx5ad2kC-VnApCSRRss3RynPmqkoSz1D7rnUiQ03vS2TLlqxLstnqK1Ci46KASBBygHqYUTHpyoB4-y0HS9Y5vFzLF-FkJZhABUHYxBRx6iTvFKKAqszqhVTip5urOqf_yaB2qeVGQWdc_SRJ7D4n8dWQn_H5Kzvz8GX5U3VmSh0AkXQUZT4EujdQ-N0LjzN1u4',
  },
  {
    title: 'Fresh Bunched Carrots',
    subtitle: 'The Green Patch • 1 Bunch',
    price: '$1.05',
    oldPrice: '$1.50',
    badge: '30% OFF',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Cufdk-eBwND1gWNP5wH5pmO6ux3NfWFuIm0FQLDJmL8Dt1alh3sJT-2NGKyVxk0VruxOZI_EwMaJObke0SXZBGPnpNIQFXHbgdR0IPmQ-HD-BtbiVnknKjxVUVd73FN3kbkbBIlhmaHYGNHrDxgCaiKLbyga5BWKmHNJlB2Jbr6gmmrHsjcbfmypYmGC2TYIvPvyNeO30WpyCliZ6HB5RWtfb0DeuH2pWCYwZW1iZu703Rd4lu3uJydr71pBMSlyNi602WDWAJM',
  },
];

const produceSpecials = [
  { title: 'Premium Carrots', price: '$1.70', oldPrice: '$2.00', badge: '15% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ_gCys8RMemXTMeAlFlzweuzwUGeiRGE3NNRMlz4zt7SjLXXN04wM2ueJv90dYJOzZj2ZBzlS03bbS-ioJTN1zdAqxuAq5MIBjSFIrtIeQnq-I6Fuk1HN_1Nq2FGaw4-zkK1bRMWRz7COW3ci1B3FWcCmofVv4ahcgK8KyvgcqtWjp53rBmbEPH_uOmo-U0qBr7ia34KCtKV2OTKhBNVzVW8wP-JRWDAPx22H3x7noHQ96gX2QZKzXxFIxAfKy8XTn2giYBjwR74' },
  { title: 'Navel Oranges', price: '$3.20', oldPrice: '$4.00', badge: '20% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCy46NbXYMwb5CYPQ1esVv7uEO1vKONEp3mQ6Pqrgf1Nn8NuKLevhElpRTJ5U-ehx1hAkSY2PG0QRqtGuire3bUNqFmcbrDeC9_gPfoJrHNs6KXIFASrat5N_sKYD2uY9YjAn8oIt4vW6TLVVbWRdM9sDzBlWBZkgPHP3UpFFXMcGkvzHWATZjNQQRzEGcjuL7GEe9wO6xZmFKbysgQ2vlrqJz9KzrjwaMsgoH89VJ0X2SbsoRUvQ3yuqetnpaVnkei55P-Mues6Fc' },
  { title: 'Sweet Strawberries', price: '$4.50', oldPrice: '$5.00', badge: '10% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHf6TzV31WPCWlJ07WZGDUc8rV6Hgtc_AO5g3xT6tJUESjxCVBjehFbq9AYEbocVDROj2Md9aq--xw2qgSYOJCi1Mz7t75dBh8mehXNalH5706WCYDy3-6w-tak6zEqTF4vvz_9vtmS0gCxdIEkPAXntla1sLSU26YtRtKdqZKzHsGiDvc4T4MyzheTDTbL-ux0K9HJEAE3X7O90TGQvJVQ92GTfdTlTXWfhj_Bv-w3NEhDMvgLxd-PDSuI4lLFzpHY4g_-V-J5qs' },
  { title: 'Garden Broccoli', price: '$1.95', oldPrice: '$3.00', badge: '35% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClwea0oujbCwSiZcKpSaifbtLRnJJ3Ja2N42iLYI-GZ2HMUSLZYY5zhcjANyAP0evC0WYAgurDtHoiODpoUoJ0O-4SRsBo3Jx2OhW141u99tB5uveUh8Aq4C88sVGP4k4nSaUrX6I9hLHmu8eFiPTiGHNe4XFgK-JkUw7xoXFPQQvgPn3R4QCL7KixOUVjP6jCqhNmCSLQ46RCg_qPWADxYJf8ngC_GcGiCuscCPT07aIOaQOCOSFOYPFbM9CfiTCIVcYh6LKUaRU' },
  { title: 'Red Seedless Grapes', price: '$2.60', oldPrice: '$3.50', badge: '25% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPBFyzWfO6tyAANydtlpe-tb5em4IkdrioJumS9-LCzhTCb4rSDNfPykFGoKoMdHR6mapekxjK9j-fJkAuHWjjh1vcz1RAyRu-eiYWzQYLDNY-7gIUsQrGjtuLdTVYV2ek6T4_gVuPEOBSPwWgQrnTjFOd3Sd_DEXRgNPLCIQTMi6DYoOq95xN257zG5cuPcx2dlkSzgl1PrRZD6v7rTWzlBk2abeHQdBeaCL391SOrD06lvjhet_wNpGDfOTL1MJY0dTcPhFxSe4' },
];

const dairySavings = [
  { title: 'Artisan Cheddar', price: '$5.50', oldPrice: '$7.00', badge: '20% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv3edkA4fEAzbLQuy3gzeHYXuXqnaDEY8i9WGersy0jiBR9CCqHAB36nOswFo2CWzptmv25H6gV36YVrdQZZ55u5EuS0KdogfrYZ_e2U9M2sHKl7e9itTF9VloZjgShz3TpL-B-I26Iwx-gsuMrM_lxdyjjJUcrE2jJzyyLd5ehtOFzlgHm4qULLnUml-7txJmDRW9z01b1AYH5P0GVXsK7LUfyE9RlnrEdxCgFnBpQxN_F75hWkdAYtDPjgYXvZyhJy_NRiylR7k' },
  { title: 'Greek Yogurt (500g)', price: '$3.20', oldPrice: '$4.00', badge: '20% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmzurWY3rBzIqiUIUF4lL0IkBw1-fnGLxs7AYOwJEsRWlBgYHoiHIihmFbbCnQ2Kw9tx7c4M2-FjS7ZBeKe88HQMhWGqyKhv5TQmU3a8Tdijlk41Z1x5g6jGNBZqGwEGdnwcHAu8GC4TdREyzJpS0UulbA5QzUOVoSPfOMPxO54aq_KUbKqkhxGXpD2DVza0FCJXA--lk7EhRRC6XzcCKzUsOrBOPigHeyrxpFc_Vg1PcaGQKBblWI4PhgF_lVDetqPhAYDSVoaac' },
  { title: 'Pure Creamery Butter', price: '$4.10', oldPrice: '$5.50', badge: '25% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiY_NVzerYJxwtEDRwL-4ksgJKukplCo_J7BZ3IoXiIFpOCAMOJLT8cQE3L2u8H7GYzRg6ZWFmzHkR4NBE1WtTzhAxVbVa_6I3S-faGfUMRQfUQ1BdKtMJJl-Siwp5Fgu4d2Itdw2osPWBFia4kgU1ROTDP5g7S9bl5J_OJPFHAgxqsh7Vzd4LYsE8ocRtcrpMlzq-LkGloX8t3zvBGviXMX-GW-Bvc_mgWUEupsqCH2AaPHk6rh7ZNfxui-CcHFxQCvSnjom9U00' },
  { title: 'Organic Oat Milk', price: '$3.00', oldPrice: '$3.75', badge: '20% OFF', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ5TZTRHW6h4Zoj8ecVTmGG7016buX4czxFLl-jm_pF-lZF7p90bylBUMLtbpy2Bb8jl9SAZzJ5AICAJgAejGYAlcW1D5h2AJaUQy0BP0Axlecr4byU79Sv1UfdsVzcBm_V22xAWMiXJm7SjPHHwEe7btBfxKF5fIEImcIh_WIurxYgrfO0wdobHoSb2aeoPPj46W4RqJcbvyZGWyi8zNngdTcbHq4oZNMa37vDtA8f4Mg7I7lF26Rv2M1X8D3FyO1g1vvHpiTmoY' },
];

const Deals = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { products } = useProductsContext();
  const { addItem } = useCart();
  const countdown = useCountdown(2 * 60 * 60 * 1000);

  const mappedFlashDeals = (products || []).slice(0, 4).map((product, index) => ({
    id: product.id,
    title: product.name,
    subtitle: `${product.category?.name || 'Fresh'} • ${product.shop?.name || 'Local seller'}`,
    price: `$${Number(product.price || 0).toFixed(2)}`,
    oldPrice: `$${(Number(product.price || 0) * 1.2).toFixed(2)}`,
    badge: ['40% OFF', '25% OFF', '50% OFF', '30% OFF'][index % 4],
    image: product.imageUrl
      ? product.imageUrl.startsWith('http')
        ? product.imageUrl
        : buildAssetUrl(product.imageUrl)
      : 'https://placehold.co/500x500/f1f5f9/64748b?text=Deal',
    productId: product.id,
  }));

  const dynamicFlashDeals = mappedFlashDeals.length ? mappedFlashDeals : flashDeals;

  const handleAddToCart = async (item) => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fallbackMatch = (products || []).find((p) =>
      String(p.name || '').toLowerCase().includes(String(item.title || '').toLowerCase().split(' ')[0])
    );
    const productId = item.productId || item.id || fallbackMatch?.id;
    if (!productId) return;
    await addItem(productId, 1);
  };

  return (
    <div className="bg-[#f8f6f6] text-slate-900 min-h-screen antialiased">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <HeroBanner />
        <FlashDeals items={dynamicFlashDeals} countdown={countdown} onAddToCart={handleAddToCart} />

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight">Fresh Produce Specials</h2>
            <Link className="text-[#ec5b13] font-bold text-sm hover:underline flex items-center gap-1" to="/products">View All <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {produceSpecials.map((item) => (
              <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-3 group relative overflow-hidden shadow-md" key={item.title}>
                <div className="absolute top-2 right-2"><span className="bg-[#ec5b13]/20 text-[#ec5b13] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#ec5b13]/30">{item.badge}</span></div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3"><img alt={item.title} className="w-full h-full object-cover" src={item.image} /></div>
                <h4 className="font-bold text-sm truncate">{item.title}</h4>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex flex-col"><span className="text-[#ec5b13] font-bold">{item.price}</span><span className="text-slate-400 line-through text-[10px]">{item.oldPrice}</span></div>
                  <button onClick={() => handleAddToCart(item)} className="w-8 h-8 rounded-full bg-[#ec5b13]/10 text-[#ec5b13] flex items-center justify-center hover:bg-[#ec5b13] hover:text-white transition-all" type="button"><span className="material-symbols-outlined text-lg">add</span></button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight">Dairy Savings</h2>
            <Link className="text-[#ec5b13] font-bold text-sm hover:underline flex items-center gap-1" to="/products">Browse Dairy <span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
            {dairySavings.map((item) => (
              <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 flex gap-4 transition-transform hover:scale-[1.02] relative" key={item.title}>
                <div className="size-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 relative"><img alt={item.title} className="w-full h-full object-cover" src={item.image} /></div>
                <div className="flex flex-col justify-between flex-1"><h4 className="font-bold text-sm">{item.title}</h4><div><span className="text-[#ec5b13] font-bold">{item.price}</span><span className="text-slate-400 line-through text-[10px] block">{item.oldPrice}</span></div></div>
                <div className="absolute -top-2 -right-2"><span className="bg-[#ec5b13] text-white text-[9px] font-black px-2 py-1 rounded-md">{item.badge}</span></div>
              </div>
            ))}
          </div>
        </section>

        <PromoBanner />
      </main>

      <Footer />
    </div>
  );
};

export default Deals;
