# Geodesy

32-bit floats lose precision and jitter when a camera moves between orbit and street level. Earth avoids this with:

- WGS84 ellipsoid mathematics in `f64`
- Geodetic latitude, longitude and altitude to Earth-Centered Earth-Fixed (ECEF) and East-North-Up (ENU) frames
- Relative-to-eye coordinate transforms so the GPU only sees small, precise offsets
