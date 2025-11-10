const fields = {
}

const outline = {
}

const new_outline = {}

const module_json = {}

const handleAdvanced = ( slug, field, value ) => {
	const ss = module_json[slug];
	if ( ! ss['attributes'] ) {
		ss['attributes'] = {}
	}
	const atts = ss['attributes']

	const advanced = fields[slug].advanced;
	if ( field === "fonts" ) {
		Object.entries( value ).forEach( ( [ key, value ] ) => {
			const settings = advanced.fonts[key].css;
			// if attribute is not in module_json, create it
			if ( ! atts[key] ) {
				atts[key] = {}
			}
			// if settings is not in attribute, create it
			if ( ! atts[key]['settings'] ) {
				atts[key]['settings'] = {}
			}
			// if decoration is not in settings, create it
			if ( ! atts[key]['settings']['decoration'] ) {
				atts[key]['settings']['decoration'] = {}
			}

			let font_type = 'font';
			if ( value?.startsWith( 'bodyFont' ) ) {
				font_type = 'bodyFont';
			}


			atts[key]['settings']['decoration'][font_type] = {}
			atts[key]['settings']['decoration'][font_type]['groupType'] = 'group-item';
			atts[key]['settings']['decoration'][font_type]['item'] = {
				'groupSlug': advanced['fonts'][key]['toggle_slug'],
				'attrName': `${ key }.decoration.${ font_type }`,
				'render': true,
				'label': value?.label,
				'component': {
					'type': 'group',
					'name': 'font' === font_type ? 'divi/font' : 'divi/font-body',
					'props': {
						'grouped': false
					}
				}
			}

			if ( value?.show_if || value?.show_if_not ) {
				if ( value?.show_if ) {
					atts[key]['settings']['decoration'][font_type]['item'] = value?.show_if;
				}

				if ( value?.show_if_not ) {
					atts[key]['settings']['decoration'][font_type]['item'] = value?.show_if_not;
				}
			}

			// Handle styleprops with selector
			if ( ! atts[key]['styleProps'] ) {
				atts[key]['styleProps'] = {}
			}
			if ( ! atts[key]['styleProps']['font'] ) {
				atts[key]['styleProps']['font'] = {}
			}
			if ( ! atts[key]['styleProps']['font']['selectors'] ) {
				atts[key]['styleProps']['font']['selectors'] = {}
			}
			if ( ! atts[key]['styleProps']['font']['selectors']['desktop'] ) {
				atts[key]['styleProps']['font']['selectors']['desktop'] = {}
			}
			if ( settings?.main ) {
				atts[key]['styleProps']['font']['selectors']['desktop']['value'] = settings.main.replace( '%%order_class%%', '{{selector}}' )
			}
			if ( settings?.hover ) {
				atts[key]['styleProps']['font']['selectors']['desktop']['hover'] = settings.hover.replace( '%%order_class%%', '{{selector}}' )
			}
			if ( settings?.important ) {
				atts[key]['styleProps']['font']['selectors']['desktop']['important'] = settings.important
			}
		} );
	}

	if ( field === "borders" ) {
		Object.entries( value ).forEach( ( [ key, value ] ) => {
			// if attribute is not in module_json, create it

			new_key = key;
			const field = fields[slug].module[new_key]
			if ( ! advanced?.borders?.[key] ) {
				return;
			}
			if ( ! atts[key] ) {
				atts[key] = {}
			}
			if ( ! atts[key]['settings'] ) {
				atts[key]['settings'] = {}
			}
			if ( ! atts[key]['settings']['decoration'] ) {
				atts[key]['settings']['decoration'] = {}
			}
			if ( ! atts[key]['settings']['decoration']['border'] ) {
				atts[key]['settings']['decoration']['border'] = {}
				atts[key]['settings']['decoration']['border']['groupType'] = 'group-item';
				atts[key]['settings']['decoration']['border']['item'] = {
					'groupSlug': advanced?.borders[key]?.toggle_slug,
					'attrName': `${ key }.decoration.border`,
					'render': true,
					'component': {
						"type": "group",
						"name": "divi/border",
						"props": {
							"grouped": false,
						}
					}
				}
			}

			if ( value?.show_if || value?.show_if_not ) {
				if ( value?.show_if ) {
					atts[key]['settings']['decoration']['border']['item'] = value?.show_if;
				}

				if ( value?.show_if_not ) {
					atts[key]['settings']['decoration']['border']['item'] = value?.show_if_not;
				}
			}

			// Handle styleProps with selector
			if ( 'default' === new_key ) {
				return;
			}
			const settings = advanced.borders[key].css;
			if ( ! atts[new_key]['styleProps'] ) {
				atts[new_key]['styleProps'] = {}
			}
			if ( ! atts[new_key]['styleProps']['border'] ) {
				atts[new_key]['styleProps']['border'] = {}
			}
			if ( ! atts[new_key]['styleProps']['border']['selectors'] ) {
				atts[new_key]['styleProps']['border']['selectors'] = {}
			}

			if ( ! atts[new_key]['styleProps']['border']['selectors']['desktop'] ) {
				atts[new_key]['styleProps']['border']['selectors']['desktop'] = {}
			}

			if ( settings?.main?.border_radii ) {
				atts[new_key]['styleProps']['border']['selector'] = settings?.main?.border_radii?.replace( '%%order_class%%', '{{selector}}' );
				atts[new_key]['styleProps']['border']['selectors']['desktop']['value'] = settings?.main.border_radii_hover?.replace( '%%order_class%%', '{{selector}}' );
			}
		} )
	}

	if ( field === "box_shadow" ) {
		Object.entries( value ).forEach( ( [ key, value ] ) => {
			// if attribute is not in module_json, create it
			const old_key = key.replace( '_shadow', '' );
			let new_key = old_key;
			if ( atts[old_key] ) {
				const field = fields[slug].module[old_key]
				if ( ! atts[old_key]['settings'] ) {
					atts[old_key]['settings'] = {}
				}
				if ( ! atts[old_key]['settings']['decoration'] ) {
					atts[old_key]['settings']['decoration'] = {}
				}
				atts[old_key]['settings']['decoration']['boxShadow'] = {};
				atts[key]['settings']['decoration']['boxShadow']['groupType'] = 'group-item';
				atts[key]['settings']['decoration']['boxShadow']['item'] = {
					'groupSlug': advanced?.box_shadow[key]?.toggle_slug,
					'attrName': `${ key }.decoration.boxShadow`,
					'render': true,
					'component': {
						"type": "group",
						"name": "divi/box-shadow",
						"props": {
							"grouped": false,
						}
					}
				}
			} else {
				new_key = key;
				const field = fields[slug].module[new_key]

				if ( ! atts[key] ) {
					atts[key] = {}
				}
				if ( ! atts[key]['settings'] ) {
					atts[key]['settings'] = {}
				}
				if ( ! atts[key]['settings']['decoration'] ) {
					atts[key]['settings']['decoration'] = {}
				}
				if ( ! atts[key]['settings']['decoration']['boxShadow'] ) {
					atts[key]['settings']['decoration']['boxShadow'] = {}
					atts[key]['settings']['decoration']['boxShadow']['groupType'] = 'group-item';
					atts[key]['settings']['decoration']['boxShadow']['item'] = {
						'groupSlug': advanced?.box_shadow[key]?.toggle_slug,
						'attrName': `${ key }.decoration.boxShadow`,
						'render': true,
						'component': {
							"type": "group",
							"name": "divi/box-shadow",
							"props": {
								"grouped": false,
							}
						}
					}
				}
			}

			// Handle styleProps with selector
			// Handle styleProps with selector
			if ( 'default' === new_key ) {
				return;
			}
			const settings = advanced.box_shadow[key].css;
			if ( ! atts[new_key]['styleProps'] ) {
				atts[new_key]['styleProps'] = {}
			}
			if ( ! atts[new_key]['styleProps']['boxShadow'] ) {
				atts[new_key]['styleProps']['boxShadow'] = {}
			}

			if ( ! atts[new_key]['styleProps']['boxShadow']['selectors'] ) {
				atts[new_key]['styleProps']['boxShadow']['selectors'] = {}
			}

			if ( ! atts[new_key]['styleProps']['boxShadow']['selectors']['desktop'] ) {
				atts[new_key]['styleProps']['boxShadow']['selectors']['desktop'] = {}
			}

			if ( settings?.main ) {
				atts[new_key]['styleProps']['boxShadow']['selector'] = settings.main.replace( '%%order_class%%', '{{selector}}' );
				atts[new_key]['styleProps']['boxShadow']['selectors']['desktop']['value'] = settings.main.replace( '%%order_class%%', '{{selector}}' );
			}

			if ( settings?.hover ) {
				atts[new_key]['styleProps']['boxShadow']['selectors']['desktop']['hover'] = settings.hover.replace( '%%order_class%%', '{{selector}}' );
			}

		} )
	}

}

const handleAdvancedField = ( field, value ) => {

}
const handleCss = ( field, value ) => {

}

const handleModule = ( slug, field, value ) => {
	// const decoration_fields = Object.keys( fields[slug].module ).filter( key => key.startsWith( `${ ini_part }_margin` ) || key.startsWith( `${ ini_part }_padding` ) || key.startsWith( `${ ini_part }_color` ) || key.startsWith( `${ ini_part }_size` ) || key.startsWith( `${ ini_part }_border` ) || key.startsWith( `${ ini_part }_box_shadow` ) || key.startsWith( `${ ini_part }_filters` ) || key.startsWith( `${ ini_part }_background` ) || key.startsWith( `${ ini_part }_spacing` ) || key.startsWith( `${ ini_part }_transition` ) || key.startsWith( `${ ini_part }_zindex` ) );
	// const advanced_fields = Object.keys( fields[slug].module ).filter( key => key.startsWith( `${ ini_part }_margin` ) || key.startsWith( `${ ini_part }_padding` ) || key.startsWith( `${ ini_part }_color` ) || key.startsWith( `${ ini_part }_size` ) || key.startsWith( `${ ini_part }_border` ) || key.startsWith( `${ ini_part }_box_shadow` ) || key.startsWith( `${ ini_part }_filters` ) || key.startsWith( `${ ini_part }_background` ) || key.startsWith( `${ ini_part }_spacing` ) || key.startsWith( `${ ini_part }_transition` ) || key.startsWith( `${ ini_part }_zindex` ) );

	const content_types = [ 'yes_no_button', 'select', 'text', 'tiny_mce', 'select_icon', 'upload', 'range', 'color-alpha', 'align', 'multiple_checkboxes' ];
	const decoration_types = [ 'custom_margin', 'composite' ];

	const ss = module_json[slug];
	if ( ! ss['attributes'] ) {
		ss['attributes'] = {}
	}
	let atts = ss['attributes'];

	if ( ! ss?.attributes?.module ) {
		ss.attributes.module = {
			"type": "object",
			"selector": "{{selector}}",
			"settings": {
				"meta": {
					"adminLabel": {}
				},
				"advanced": {
					"link": {
						"groupType": "group-item",
						"item": {
							"groupSlug": "contentLink",
							"priority": 20,
							"render": true,
							"component": {
								"type": "group",
								"name": "divi/link",
								"props": {
									"grouped": false
								}
							}
						}
					},
					"htmlAttributes": {}
				},
				"decoration": {
					"animation": {},
					"background": {},
					"border": {},
					"boxShadow": {},
					"conditions": {},
					"disabledOn": {},
					"filters": {},
					"overflow": {},
					"position": {},
					"scroll": {},
					"sizing": {},
					"spacing": {},
					"sticky": {},
					"transform": {},
					"transition": {},
					"zIndex": {}
				}
			},
			"styleProps": {
				"spacing": {
					"important": true
				}
			},
			"default_value": {
				"meta": {
					"adminLabel": {
						"desktop": {
							"value": ss?.title ?? ''
						}
					}
				}
			}
		}
	}

	let settings = fields[slug].module[field];
	const space_mapper = [ '_padding', '_margin', '_padding_table', '_padding_phone', '_last_edited', '_margin_table', '_margin_phone' ];
	const get_matched = ( key ) => {
		const matchedSuffix = space_mapper.find( suffix => key.endsWith( suffix ) );
		return matchedSuffix ? { matchedItem: key, matchedSuffix } : false;
	}

	// if ( 'custom_margin' === settings?.type ) {
	// 	let return_early = false;
	// 	Object.keys( module_json[slug]['attributes'] ).forEach( key => {
	// 		const matched = get_matched( key );
	// 		if ( matched ) {
	// 			const { matchedItem, matchedSuffix } = matched;
	// 			return_early = true;
	// 			// if ( '_padding_table' === matchedSuffix || '_padding_phone' === matchedSuffix || '_margin_table' === matchedSuffix || '_margin_phone' === matchedSuffix ) {
	// 			// 	atts[key]['settings']['decoration']['spacing']['item']['features']['responsive'] = true;
	// 			// }
	// 		}
	//
	// 		if ( key.startsWith( `${ field }` ) || key.startsWith( `${ field }` ) ) {
	// 			// Check for padding, margin alone
	// 			// If I already have padding/margin add others
	// 			// Add responsive attributes here on next go
	// 		}
	// 	} );
	//
	// 	if ( return_early ) {
	// 		return;
	// 	}
	// }

	if ( ! atts[field] ) {
		atts[field] = {};
	}

	atts[field]["type"] = "object";
	atts[field]["selector"] = "{{selector}}";

	atts[field]["settings"] = {
		"innerContent": {}
	}

	if ( 'custom_margin' === settings?.type ) {
		if ( ! atts[field]['settings']['decoration'] ) {
			atts[field]['settings']['decoration'] = {}
		}
		atts[field]["settings"]["decoration"]["spacing"] = {
			"groupType": "group-item",
			"item": {
				"groupSlug": settings["toggle_slug"],
				"attrName": `${ field }.decoration.spacing`,
				"label": settings["label"],
				"render": true,
				"features": {
					"responsive": false
				},
				"component": {
					"type": "group",
					"name": "divi/spacing",
					"props": {
						"grouped": false
					}
				}
			},
		}
		if ( settings?.show_if ) {
			atts[field]["settings"]["decoration"]["spacing"]["item"]["show_if"] = settings?.show_if;
		}
		if ( settings?.show_if_not ) {
			atts[field]["settings"]["decoration"]["spacing"]["item"]["show_if_not"] = settings?.show_if_not;
		}

		if ( settings?.description ) {
			atts[field]["settings"]["decoration"]["spacing"]["item"]["description"] = settings["description"];
		}
		if ( settings?.priority ) {
			atts[field]["settings"]["decoration"]["spacing"]["item"]["priority"] = settings["priority"];
		}

		return;
	}

	if ( 'composite' === settings?.type ) {
		if ( ! atts[field]['settings']['decoration'] ) {
			atts[field]['settings']['decoration'] = {}
		}
		atts[field]["settings"]["decoration"]["background"] = {
			"groupType": "group-item",
			"item": {
				"groupSlug": settings["toggle_slug"],
				"attrName": `${ field }.decoration.background`,
				"label": settings["label"],
				"render": true,
				"features": {
					"responsive": false
				},
				"component": {
					"type": "group",
					"name": "divi/background",
					"props": {
						"grouped": false
					}
				}
			},
		}
		if ( settings?.show_if ) {
			atts[field]["settings"]["decoration"]["background"]["item"]["show_if"] = settings?.show_if;
		}
		if ( settings?.show_if_not ) {
			atts[field]["settings"]["decoration"]["background"]["item"]["show_if_not"] = settings?.show_if_not;
		}

		if ( settings?.description ) {
			atts[field]["settings"]["decoration"]["background"]["item"]["description"] = settings["description"];
		}
		if ( settings?.priority ) {
			atts[field]["settings"]["decoration"]["background"]["item"]["priority"] = settings["priority"];
		}

		return;
	}


	if ( settings?.default ) {
		atts[field]["default_value"] = {
			"innerContent": {
				"desktop": {
					"value": settings?.default
				}
			}
		}


		if ( 'multiple_checkboxes' === settings?.type ) {
			const enabled_value = [];
			const default_value = settings?.default?.split( '|' );
			const keys = Object.keys( settings?.options );
			for ( let i = 0; i < keys.length; i++ ) {
				if ( default_value[i] === 'on' ) {
					enabled_value.push( keys[i] );
				}
			}

			atts[field]["default_value"] = {
				"innerContent": {
					"desktop": {
						"value": enabled_value
					}
				}
			}
		}
	}

	if ( content_types.includes( settings?.type ) ) {
		atts[field]["settings"]["innerContent"] = {
			"groupType": "group-item",
			"item": {
				"groupSlug": settings["toggle_slug"],
				"attrName": `${ field }.innerContent`,
				"label": settings["label"],
				"render": true,
			}
		}

		if ( settings?.show_if ) {
			atts[field]["settings"]["innerContent"]["item"]["show_if"] = settings?.show_if;
		}
		if ( settings?.show_if_not ) {
			atts[field]["settings"]["innerContent"]["item"]["show_if_not"] = settings?.show_if_not;
		}

		if ( settings?.description ) {
			atts[field]["settings"]["innerContent"]["item"]["description"] = settings["description"];
		}
		if ( settings?.priority ) {
			atts[field]["settings"]["innerContent"]["item"]["priority"] = settings["priority"];
		}

		if ( settings?.mobile_options || settings?.responsive || settings?.dynamic_main_content || settings?.sticky || settings?.dynamic_content ) {
			atts[field]["settings"]["innerContent"]["item"]["features"] = {};
			if ( settings?.mobile_options || settings?.responsive ) {
				atts[field]["settings"]["innerContent"]["item"]["features"]["responsive"] = true;
			} else {
				atts[field]["settings"]["innerContent"]["item"]["features"]["responsive"] = false;
			}
			if ( settings?.sticky ) {
				atts[field]["settings"]["innerContent"]["item"]["features"]["sticky"] = true;
			}
			if ( settings?.dynamic_main_content ) {
				atts[field]["settings"]["innerContent"]["item"]["features"]["dynamicContent"] = {
					type: settings.dynamic_main_content
				};
			}
			if ( settings?.dynamic_content ) {
				atts[field]["settings"]["innerContent"]["item"]["features"]["dynamicContent"] = {
					type: settings.dynamic_content
				};
			}
		}
	}


	if ( 'yes_no_button' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/toggle",
		};
	}

	if ( 'select' === settings?.type ) {
		let options = {};
		Object.entries( settings?.options ).forEach( ( [ key, value ] ) => {
			options[key] = {
				"label": value,
			}
		} );
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/select",
			"props": {
				"options": options
			}
		};
	}

	if ( 'text' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/text",
		};
	}

	if ( 'tiny_mce' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/richtext",
		};
	}

	if ( 'select_icon' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/icon-picker",
		};
	}

	if ( 'upload' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/upload",
			"props": {
				"syncImageData": {
					"src": true,
					"id": true,
					"alt": true,
					"titleText": false
				}
			}
		};
	}

	if ( 'range' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/range",
			"props": settings?.range_settings
		};
	}

	if ( 'color-alpha' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/color-picker",
		};
	}

	if ( 'align' === settings?.type ) {
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/button-options",
			"props": {
				"options": {
					"left": {
						"icon": "divi/text-align-left"
					},
					"center": {
						"icon": "divi/text-align-center"
					},
					"right": {
						"icon": "divi/text-align-right"
					}
				}
			}
		};
	}

	if ( 'multiple_checkboxes' === settings?.type ) {
		let options = [];

		Object.entries( settings?.options ).forEach( ( [ key, value ] ) => {
			options.push( {
				"label": value,
				"value": key
			} );
		} );
		atts[field]["settings"]["innerContent"]["item"]["component"] = {
			"type": "field",
			"name": "divi/checkboxes",
			"props": {
				"options": options
			}
		};
	}

	// Inline Editor
	if ( 'text' === settings?.type || 'tiny_mce' === settings?.type ) {
		atts[field]['inlineEditor'] = 'text' === settings?.type ? 'plainText' : 'richText';
	}

	// Handle styles font, border,  boxShadow, margin_padding, background registered from utils
}

// Object.entries( fields ).forEach( ( [ key, value ] ) => {
// 	if ( value.advanced ) {
// 		Object.entries( value.advanced ).forEach( ( [ keyAdvanced, valueAdvanced ] ) => {
// 			handleAdvancedField( keyAdvanced, valueAdvanced );
// 		} );
// 	} else if ( value.css ) {
// 		Object.entries( value.css ).forEach( ( [ keyCss, valueCss ] ) => {
// 			handleCss( keyCss, valueCss );
// 		} );
// 	} else if ( value.module ) {
// 		Object.entries( value.module ).forEach( ( [ keyModule, valueModule ] ) => {
// 			handleModule( keyModule, valueModule );
// 		} );
// 	}
// } );

const handleToggle = ( slug, field, value ) => {
	const settings = fields[slug].toggle[field];
	const ss = module_json[slug];
	let panel = 'content';
	if ( field === 'advanced' ) {
		panel = 'design';
	}
	if ( field === 'custom_css' ) {
		panel = 'advanced';
	}

	if ( ! ss['settings'] ) {
		ss['settings'] = {}
	}

	ss['settings']['content'] = 'auto';
	ss['settings']['design'] = 'auto';
	ss['settings']['advanced'] = 'auto';

	if ( ! ss['settings']['groups'] ) {
		ss['settings']['groups'] = {}
	}

	const module_keys = [ 'admin_label', 'background', 'border', 'box_shadow', 'transform', 'width', 'margin_padding', 'animation', 'filters', "position_fields", 'hover_transitions', 'classes', 'custom_css', 'visibility', 'conditions', 'scroll_effects' ];

	Object.entries( settings.toggles ).forEach( ( [ key, value ] ) => {
		const label = value?.title ?? value;

		if ( module_keys.includes( key ) ) {
			return;
		}
		ss['settings']['groups'] [key] = {
			"panel": panel,
			"priority": value?.priority,
			"groupName": key,
			"multiElements": true,
			"component": {
				"name": "divi/composite",
				"props": {
					"groupLabel": label,
				}
			}
		}
	} );

	ss['settings']['groups']['contentLink'] = {
		"panel": "content",
		"groupName": "contentLink",
		"multiElements": true,
		"component": {
			"name": "divi/composite",
			"props": {
				"groupLabel": "Link"
			}
		}
	}
}

Object.entries( fields ).forEach( ( [ slug, value ] ) => {
	if ( ! module_json[slug] ) {
		module_json[slug] = {}
	}

	console.log( 'check: ', value, slug, value.slug )
	const name = value.slug.replace( /_/g, '-' ).split( '-' );
	const ns = name.shift();
	const part = name.join( '-' );
	module_json[slug]['name'] = `${ ns }/${ part }`;
	module_json[slug]['d4Shortcode'] = value.slug;
	module_json[slug]['title'] = value.name;
	if ( value?.plural ) {
		module_json[slug]['titles'] = value.plural;
	}
	module_json[slug]['category'] = 'module';
	if ( value?.is_child ) {
		module_json[slug]['category'] = 'child-module';
	}
	module_json[slug]['folder'] = 'diviflash-modules';

	if ( value.toggle ) {
		Object.entries( value.toggle ).forEach( ( [ keyToggle, valueToggle ] ) => {
			handleToggle( slug, keyToggle, valueToggle )
		} )
	}
} )

Object.entries( outline ).forEach( ( [ slug, value ] ) => {
	if ( value.module ) {
		Object.entries( value.module ).forEach( ( [ keyModule, valueModule ] ) => {
			handleModule( slug, keyModule, valueModule );
		} );
	}
	if ( value.advanced ) {
		Object.entries( value.advanced ).forEach( ( [ keyAdvanced, valueAdvanced ] ) => {
			handleAdvanced( slug, keyAdvanced, valueAdvanced );
		} );
	}
	if ( value.css ) {
		Object.entries( value.css ).forEach( ( [ keyCss, valueCss ] ) => {
			handleCss( keyCss, valueCss );
		} );
	}
} );

const duplicate_spacing = []
const space_mapper = [ '_padding', '_margin', '_padding_tablet', '_padding_phone', '_last_edited', '_margin_tablet', '_margin_phone' ];
Object.entries( module_json ).forEach( ( [ slug, value ] ) => {
	Object.entries( module_json[slug].attributes ).forEach( ( [ key, value ] ) => {
		if ( space_mapper.find( suffix => key.endsWith( suffix ) ) ) {
			duplicate_spacing.push( key );
		}
	} );

	const groups = {};

	duplicate_spacing.forEach( key => {
		const match = key.match( /^(.*)_(margin|padding)(?:_.*)?$/ );

		if ( match ) {
			const prefix = match[1]; // e.g., 'heading_spacing_h1'
			if ( ! groups[prefix] ) {
				groups[prefix] = [];
			}
			groups[prefix].push( key );
		}
	} );

	Object.entries( groups ).forEach( ( [ key, value ] ) => {
		let current_value = module_json[slug].attributes[`${ key }_margin`];
		if ( ! current_value || current_value === undefined ) {
			current_value = module_json[slug].attributes[`${ key }_padding`];
		}

		module_json[slug].attributes[key] = current_value;
		if ( value.includes( `${ key }_margin_phone` ) || value.includes( `${ key }_margin_table` ) || value.includes( `${ key }_padding_phone` ) || value.includes( `${ key }_padding_table` ) ) {
			if ( module_json[slug].attributes[key] === undefined ) {
				return
			}

			module_json[slug].attributes[key]['settings']['decoration']['spacing']['item']['features']['responsive'] = true;
		}
		if ( typeof value === 'object' ) {
			value.forEach( value => {
				delete module_json[slug].attributes[value];
			} );
		}
	} );
} );


// console.log( groups );

console.log( module_json );