import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MemberInput } from '../../libs/dto/member/member.input.js';
import { Member } from '../../libs/dto/member/member.js';

@Injectable()
export class MemberService {
	constructor(@InjectModel('Member') private readonly memberModel: Model<null>) {}

	public async signup(input: MemberInput): Promise<Member> {
		try {
			//HASHING
			const result = await this.memberModel.create(input);
			// AUTHENTICATION TOKENS
			return result;
		} catch (err) {
			console.log('ERROR on signup service model', err);
			throw new BadRequestException(err);
		}
	}

	// public async login(): Promise<Member> {
	//     try {

	//         return "LOGIN PAGE"

	//     } catch (err) {

	//         console.log("ERROR on signup service model", err)
	//         throw new BadRequestException(err)
	//     }

	// }

	public async updateMember(): Promise<String> {
		return 'UPDATE MEMBER PAGE';
	}

	public async getMember(): Promise<String> {
		return 'GET MEMBER PAGE';
	}
}
