export const glassClass='agu-glass';
export function glassAttributes({translucent=false}={}){if(typeof translucent!=='boolean')throw new TypeError('translucent must be boolean');return {class:glassClass,'data-translucent':String(translucent)}}

export function surfaceAttributes({translucent=false,density='comfortable',layout='single'}={}){
 if(!['compact','comfortable'].includes(density)||!['single','adaptive'].includes(layout))throw new RangeError('unsupported surface options');
 return {...glassAttributes({translucent}),'data-density':density,'data-layout':layout};
}
