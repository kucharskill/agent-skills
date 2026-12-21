# Comparing MSVC C++ builds

Choose the smallest comparison that answers the question. Use only authorized artifacts. Keep an independent inventory of the functions, virtual tables and slots you expect to compare.

| Question | Tool and inputs | What to verify |
| --- | --- | --- |
| Did code generation change? | `objdiff` with two corresponding COFF objects | Pair the reference and rebuilt symbols. Inspect instruction and relocation differences, including unmatched symbols on both sides. |
| Are the comparison inputs identified? | `reccmp-project` with the reference image and the rebuild directory | Check the selected target, reference hash, source root, rebuilt image and matching linker PDB. |
| How similar are mapped functions? | `reccmp` with both linked images, the rebuild's PDB and annotated sources | Inspect the per-function diff and the two addresses. Record unmapped functions separately. |
| Do virtual calls select the same methods? | `reccmp-vtable` with the same inputs plus table and method mappings | Compare each slot's resolved destination and report missing tables or unresolved entries. |

## Establish the inputs

1. Check the machine type of both inputs. Compare like architectures. Record compiler and linker options that affect code generation, debug information and function folding.
2. For object comparisons, use symbol-bearing objects from corresponding translation units. A PDB was unnecessary in the tested x86 and x64 builds. Verify the paired symbol on the opposite side before interpreting `match_percent`. A missing pair has no similarity score. For aggregate reports, check the configured units, function counts, matched code and fuzzy score separately.
3. For linked images, register the reference image with `reccmp-project`. In the rebuild directory, explicitly select detection of the recompiled image and PDB. Inspect the resulting target. A missing PDB produced a warning and an incomplete target despite exit 0. Detection also accepted a different PDB with the expected filename. For RSDS records, compare the image's debug GUID and age with the PDB's.
4. Match source annotations to the target ID and **reference** virtual addresses. Use `FUNCTION` for definitions and `VTABLE` for classes. Verify the rebuilt mappings against symbols and line information. An address in a linker map and a raw file offset use different coordinates.

## Interpret the report

- **Architecture.** In synthetic tests, `objdiff` compared both x86 and x64 COFF objects. `reccmp-project` detected both builds, but the tested `reccmp` and `reccmp-vtable` rejected x64 PE images as unsupported (i386 only). Record that outcome as unsupported. For x64, cross-check object diffs and resolve slots independently from the linked images and their symbols.
- **Coverage.** Count expected, paired, compared and missing items in the same scope. Separate runtime startup code from the methods under test. A report can show 100% implemented for a small detected subset. Supply an expected total only if independently known. Check the denominator, accuracy and progress separately. Address alignment only indicates where functions landed.
- **Exit status.** Read diagnostics and verify a fresh report. Both `objdiff` and `reccmp` returned 0 with differences and with no relevant pairs. An empty `data` array or zero tables provides no comparison evidence. With `reccmp-vtable`, exit 1 accompanied both a real mismatch and a tool failure. Check the mismatch count and slot diff, and reject a run with a traceback even if it prints a success percentage.
- **Table coverage.** On x86, one MSVC toolset produced a recognized table while another yielded `Vtables found: 0` followed by `100% match` for the same class. Check the expected class, base subobject, table address and method mappings before calling a table matched.

## Verify slot order and behavior independently

For each build, locate the table's first callable slot. Use the image's pointer width (4 bytes on x86, 8 on x64). Resolve each entry with that build's symbols or linker map. For objects, inspect relocation targets. Compare the ordered method identities, including any adjustment thunks, and mark unknown destinations unresolved.

Use separate controls for an unchanged build, a changed method body and a swap of two virtual declarations. A changed constant altered the output while the affected function still scored above 99% in `objdiff`. In the three-slot swap, all three method scores stayed at 100% and the table bytes stayed identical because the methods moved too. Resolving the destinations revealed two changed slots. Rebuilding the caller alongside the class also hid the change in the observed outputs.

Report code similarity and slot correspondence separately. To test ABI compatibility, use an unchanged, authorized caller per architecture and verify the calling convention and object layout. To test behavior, compare outputs and side effects against independent expectations for stated inputs. Limit conclusions to the interfaces and cases exercised.
