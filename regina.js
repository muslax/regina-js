/**
 * Regina JS
 * Pustaka sederhana perihal nama-nama desa di Indonesia
 * Versi: 1.0.0 - 20260411
 * Oleh: Arif Muslax
 * https://github.com/muslax/regina-js
 */
(function (w) {
  if (w.regina) throw new Error("Sudah ada regina");

  const D1 = 1;
  const D2 = 2;
  const D3 = 3;
  const D4 = 4;
  const map1 = new Map();
  const map2 = new Map();
  const map3 = new Map();
  const map4 = new Map();

  /**
   *
   * @param {Number} type
   * @param {String} keys
   * @param {Array} values
   */
  function addData(type, keys, values) {
    if (!(type == D1 || type == D2 || type == D3 || type == D4)) {
      throw new Error("Invalid type");
    }

    values.forEach((value) => {
      let o = {};
      o.id = value[0]; // First item in value is assigned as ID

      keys.forEach((k, i) => {
        o[k] = value[i + 1];
      });

      if (type == D1) {
        o.children = () => {
          return d2(o.id);
        };
        map1.set(value[0], o);
      } else if (type == D2) {
        o.children = () => {
          return d3(o.id);
        };
        map2.set(value[0], o);
      } else if (type == D3) {
        o.children = () => {
          return d4(o.id);
        };
        map3.set(value[0], o);
      } else if (type == D4) {
        o.children = () => {
          return [];
        };
        map4.set(value[0], o);
      }
    });
  }

  function find(type, keyLike) {
    if (!(type == D1 || type == D2 || type == D3 || type == D4)) {
      throw new Error("Invalid type");
    }

    const map =
      type == D1 ? map1 : type == D2 ? map2 : type == D3 ? map3 : map4;

    if (keyLike === undefined) return Array.from(map.values());

    if (typeof keyLike == "string") {
      //
    }

    const prefix = "" + keyLike;
    const keys = Array.from(map.keys()).filter((k) =>
      ("" + k).startsWith(prefix),
    );

    const array = [];
    keys.forEach((key) => array.push(map.get(key)));
    return array;
  }

  function d1(keyLike) {
    return find(D1, keyLike);
  }

  function d2(keyLike) {
    return find(D2, keyLike);
  }

  function d3(keyLike) {
    return find(D3, keyLike);
  }

  function d4(keyLike) {
    return find(D4, keyLike);
  }

  const regina = {
    D1,
    D2,
    D3,
    D4,
    addData,
    d1,
    d2,
    d3,
    d4,
  };

  w.regina = regina;
})(window);